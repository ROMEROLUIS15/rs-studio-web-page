import sqlite3
from contextlib import closing
from dataclasses import dataclass
from pathlib import Path
from time import time
from typing import Literal
from uuid import uuid4


@dataclass(frozen=True)
class Reservation:
    token: str


@dataclass(frozen=True)
class Replay:
    response: str


type Claim = Reservation | Replay | Literal["conflict", "pending"]


class IdempotencyStore:
    def __init__(self, path: Path, namespace: str, ttl_seconds: int = 86_400) -> None:
        self.path = path
        self.namespace = namespace
        self.ttl_seconds = ttl_seconds

    def initialize(self) -> None:
        self.path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        with closing(sqlite3.connect(self.path)) as connection, connection:
            connection.executescript(
                """
                CREATE TABLE IF NOT EXISTS style_requests (
                    namespace TEXT NOT NULL,
                    operation_key TEXT NOT NULL,
                    fingerprint TEXT NOT NULL,
                    token TEXT NOT NULL,
                    expires_at REAL NOT NULL,
                    response TEXT,
                    PRIMARY KEY (namespace, operation_key)
                );
                CREATE INDEX IF NOT EXISTS style_requests_expiry
                ON style_requests (expires_at);
                """
            )

    def claim(self, key: str, fingerprint: str) -> Claim:
        with closing(sqlite3.connect(self.path)) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            now = time()
            connection.execute("DELETE FROM style_requests WHERE expires_at <= ?", (now,))
            row = connection.execute(
                """
                SELECT fingerprint, response FROM style_requests
                WHERE namespace = ? AND operation_key = ?
                """,
                (self.namespace, key),
            ).fetchone()
            if row is not None:
                if row[0] != fingerprint:
                    return "conflict"
                return Replay(row[1]) if isinstance(row[1], str) else "pending"

            token = uuid4().hex
            connection.execute(
                """
                INSERT INTO style_requests
                (namespace, operation_key, fingerprint, token, expires_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (self.namespace, key, fingerprint, token, now + self.ttl_seconds),
            )
            return Reservation(token)

    def complete(self, key: str, reservation: Reservation, result: str) -> None:
        with closing(sqlite3.connect(self.path)) as connection, connection:
            updated = connection.execute(
                """
                UPDATE style_requests SET response = ?, expires_at = ?
                WHERE namespace = ? AND operation_key = ? AND token = ? AND response IS NULL
                """,
                (
                    result,
                    time() + self.ttl_seconds,
                    self.namespace,
                    key,
                    reservation.token,
                ),
            )
            if updated.rowcount != 1:
                raise RuntimeError("La reserva idempotente dejó de estar vigente.")

    def abandon_demo(self, key: str, reservation: Reservation) -> None:
        # La demostración es pura y no deja efectos externos que reconciliar.
        with closing(sqlite3.connect(self.path)) as connection, connection:
            connection.execute(
                """
                DELETE FROM style_requests
                WHERE namespace = ? AND operation_key = ? AND token = ? AND response IS NULL
                """,
                (self.namespace, key, reservation.token),
            )
