"""
Usage

uv run find_number_of_reminders.py \
    --path-to-role sample_input.txt \
    --path-role-json ../../packages/botc-character-sheet/src/data/roles.json \
    --output sample_output.txt

OR

uv run find_number_of_reminders.py \
    --path-to-script Catfishing.json \
    --path-role-json ../../packages/botc-character-sheet/src/data/roles.json \
    --output sample_output.txt
"""

import argparse
import json


def generate_argparse() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Generate number of reminders given a list of newline separated roles"
        )
    )
    parser.add_argument(
        "--path-to-role",
        required=False,
        help="Path to newline separated role file",
    )
    parser.add_argument(
        "--path-to-script",
        required=False,
        help="Path to JSON script",
    )
    parser.add_argument(
        "--path-role-json",
        required=True,
        help="Path role.json file",
    )
    parser.add_argument("--output-file", required=False, help="path to output file")
    parser.add_argument(
        "--is-sorted",
        required=False,
        action=argparse.BooleanOptionalAction,
        default=True,
        help="Sort the output alphabetically or not. True to sort. Defaults to true",
    )
    return parser


def generate_role_by_name_dict(path_to_role_json: str) -> tuple:
    with open(path_to_role_json, "r") as file:
        data = json.load(file)
    by_id = {}
    by_name = {}
    for line in data:
        by_id[line["id"]] = line
        by_name[line["name"]] = line
    return (by_id, by_name)


def generate_reminder(
    role_by_name_dict: dict, input_file: str, output_file: str, is_sorted: bool
):
    result = []
    with open(input_file, "r") as file:
        lines = file.read().split("\n")
        lines = [e for e in lines if e]
        for line in lines:
            if line:
                input_role = line.split(":")[0]
                role_json_object = role_by_name_dict.get(input_role)
                if role_json_object:
                    reminder_list = _get_reminders(role_json_object)
                    role_data = f"{len(reminder_list)}, {reminder_list}"
                    result.append((line, role_data))
    result_list = _format_output(result, is_sorted)
    _write_output(result_list, output_file)


def generate_reminder_and_edition(
    role_by_id_dict: dict, input_file: str, output_file: str, is_sorted: bool
):
    result = []
    with open(input_file, "r") as file:
        json_file = json.load(file)
        for role_id in json_file:
            if isinstance(role_id, str):
                role_json_object = role_by_id_dict.get(role_id)
                if role_json_object:
                    reminder_list = _get_reminders(role_json_object)
                    edition = role_json_object.get("edition")
                    name = role_json_object.get("name")
                    role_data = f"{edition}, {len(reminder_list)}, {reminder_list}"
                    result.append((name, role_data))
    result_list = _format_output(result, is_sorted)
    _write_output(result_list, output_file)


def _get_reminders(role_json_object: dict) -> list:
    reminders = role_json_object.get("reminders") or []
    reminders_global = role_json_object.get("remindersGlobal") or []
    return reminders + reminders_global


def _format_output(result: list[tuple[str, str]], is_sorted: bool) -> list:
    if is_sorted:
        result.sort(key=lambda item: item[0])

    if not result:
        return []

    max_length = max(len(role_name) for role_name, _ in result)

    return [
        f"{role_name:<{max_length}} : {role_data}" for role_name, role_data in result
    ]


def _write_output(result: list, output_file: str):
    if output_file:
        with open(output_file, "w") as outfile:
            outfile.write("\n".join(result) + "\n")
    else:
        print(result)


if __name__ == "__main__":
    parser = generate_argparse()
    args = parser.parse_args()

    role_tuples = generate_role_by_name_dict(args.path_role_json)
    role_by_id, role_by_name = role_tuples
    if args.path_to_role:
        generate_reminder(
            role_by_name, args.path_to_role, args.output_file, args.is_sorted
        )
    elif args.path_to_script:
        generate_reminder_and_edition(
            role_by_id, args.path_to_script, args.output_file, args.is_sorted
        )
