import json
from math import gcd
from functools import reduce
class Task:
    def __init__(self, id, execution_time, period, deadline):
        self.id = id
        self.execution_time = execution_time
        self.period = period
        self.deadline = deadline


def load_tasks(filename):
    with open(filename) as f:
        task_data = json.load(f)
    return [Task(**task) for task in task_data]

def calculate_hyperperiod(tasks):

    def lcm(x, y): return x * y // gcd(x, y)
    return reduce(lcm, [task.period for task in tasks])

def edl_schedule(tasks, hyperperiod):
    timeline = [None] * hyperperiod
    deadlines = []
    for task in tasks:
        for i in range(hyperperiod // task.period):
            deadlines.append((i * task.period + task.deadline, task))
    deadlines.sort(key=lambda x: x[0], reverse=True)
    for deadline, task in deadlines:
        t = deadline - 1
        remain = task.execution_time
        while remain > 0 and t >= 0:
            if timeline[t] is None:
                timeline[t] = task.id
                remain -= 1
            t -= 1
    return timeline

def itb_schedule(tasks, hyperperiod):
    timeline = [None] * hyperperiod
    releases = []
    for task in tasks:
        for i in range(hyperperiod // task.period):
            release_time = i * task.period
            deadline = release_time + task.deadline
            releases.append((release_time, deadline, task))
    releases.sort(key=lambda x: x[1])  # earliest deadline first
    for release_time, deadline, task in releases:
        remain = task.execution_time
        t = release_time
        while remain > 0 and t < deadline:
            if timeline[t] is None:
                timeline[t] = task.id
                remain -= 1
            t += 1
    return timeline

def schedule_to_json(timeline):
    result = []
    for t, task_id in enumerate(timeline):
        result.append({"time": t, "task": task_id if task_id else "-"})
    return result


filename = "input.json"
print("EDL or ITB")
algorithm = input().strip().upper()

tasks = load_tasks(filename)
hyperperiod = calculate_hyperperiod(tasks)

if algorithm == "EDL":
    timeline = edl_schedule(tasks, hyperperiod)
elif algorithm == "ITB":
    timeline = itb_schedule(tasks, hyperperiod)
else:
    print("invalid EDL or ITB")
    exit(1)

output = schedule_to_json(timeline)


with open("output.json", "w", encoding="utf-8") as f:
    json.dump(output, f, indent=2, ensure_ascii=False)

