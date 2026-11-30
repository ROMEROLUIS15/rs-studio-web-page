import argparse
from dataclasses import dataclass
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ConfigDict, TypeAdapter


class DemoCase(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")

    id: str
    description: str
    image_mock: str
    goal: Literal["natural", "dramatico", "diario", "evento"]
    expected_category: Literal["pestanas", "cejas", "unas"] | None
    expected_top_service: str | None
    acceptable_alternatives: list[str]
    is_valid_beauty_image: bool


@dataclass(frozen=True)
class DemoResult:
    service: str
    alternatives: tuple[str, ...]


def simulate(case: DemoCase) -> DemoResult | None:
    description = case.description.lower()
    if len(case.image_mock) < 20 or "mock_car" in case.image_mock:
        return None
    if "volumen" in description or case.goal == "dramatico":
        return DemoResult("pestanas-volumen-ruso", ("pestanas-hibridas",))
    if "nail art" in description or case.goal == "evento":
        return DemoResult("unas-nail-art", ("unas-acrilicas-elegantes", "unas-gel-polish"))
    if "gel" in description or "nude" in description:
        return DemoResult("unas-gel-polish", ("unas-acrilicas-elegantes",))
    if "laminado" in description or "peinadas" in description:
        return DemoResult("cejas-laminado", ("cejas-microblading",))
    if "microblading" in description:
        return DemoResult("cejas-microblading", ("cejas-laminado",))
    return DemoResult("pestanas-clasicas", ("pestanas-lifting", "pestanas-hibridas"))


class Arguments(argparse.Namespace):
    check: bool
    report: Path | None


def main() -> int:
    parser = argparse.ArgumentParser(description="Regresión offline con fixtures sintéticos.")
    parser.add_argument(
        "--check", action="store_true", help="Falla ante una regresión de fixtures."
    )
    parser.add_argument("--report", type=Path, help="Ruta opcional del informe Markdown.")
    args = Arguments()
    parser.parse_args(namespace=args)

    dataset = Path(__file__).with_name("dataset.json")
    cases = TypeAdapter(list[DemoCase]).validate_json(dataset.read_bytes())
    valid = 0
    negative = 0
    top_one = 0
    top_three = 0
    rejected = 0
    for case in cases:
        result = simulate(case)
        if not case.is_valid_beauty_image:
            negative += 1
            rejected += result is None
            continue
        valid += 1
        if result is None:
            continue
        top_one += result.service == case.expected_top_service
        acceptable = {case.expected_top_service, *case.acceptable_alternatives}
        ranking = (result.service, *result.alternatives)[:3]
        top_three += any(service in acceptable for service in ranking)

    report = (
        "# Regresión de demostración del asesor visual\n\n"
        f"- Casos sintéticos evaluados: {len(cases)}\n"
        f"- Primera sugerencia esperada: {top_one}/{valid}\n"
        f"- Opción aceptable entre las tres primeras: {top_three}/{valid}\n"
        f"- Casos negativos rechazados por reglas simuladas: {rejected}/{negative}\n\n"
        "La simulación usa etiquetas de texto y marcadores sintéticos. "
        "La evaluación de imágenes, el contrato HTTP y los tiempos de un modelo real "
        "requieren ejecuciones con sus respectivas entradas y sistemas.\n"
    )
    print(report, end="")
    if args.report is not None:
        args.report.write_text(report, encoding="utf-8")

    passed = valid > 0 and negative > 0 and top_one == top_three == valid and rejected == negative
    return 1 if args.check and not passed else 0


if __name__ == "__main__":
    raise SystemExit(main())
