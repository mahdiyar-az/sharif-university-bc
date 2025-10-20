import json

class Task:
    def __init__(self, task_id, parent_id, execution_time, deadline):
        self.task_id = task_id
        self.parent_id = parent_id
        self.execution_time = execution_time
        self.deadline = deadline
        self.start_time = None
        self.end_time = None


def read_json(input_file):
    with open(input_file, 'r') as file:
        data = json.load(file)
    tasks = []
    for task_data in data:
        task = Task(
            task_id=task_data['taskId'],
            parent_id=task_data['parentId'],
            execution_time=task_data['executionTime'],
            deadline=task_data['deadline']
        )
        tasks.append(task)
    return tasks

def get_task_by_id(tasks, task_id):
    for task2 in tasks:
        if task2.task_id == task_id:
            return task2
    return None


def schedule_tasks(tasks):
    time = 0
    while (True):
        a = []
        for task in tasks:
            if task.start_time != None or task.end_time != None:
                continue
            if task.parent_id == None:
                a.append(task)
            task3 = get_task_by_id(tasks,task.parent_id)
            if task3 != None and task3.start_time != None and task3.end_time != None:
                a.append(task)

        if len(a) == 0:
            break
        a.sort(key=lambda task: task.deadline)
        a[0].start_time = time
        time = time + a[0].execution_time
        a[0].end_time = time

    return tasks


def write_all_tasks_to_file(tasks, output_filename="output.json"):
    task_list = []
    for task in tasks:
        a = []
        a.append(task.start_time)
        a.append(task.end_time)
        task_dict = {
            "taskId": task.task_id,
            "executionTimes": a,

        }
        task_list.append(task_dict)

    with open(output_filename, "w", encoding="utf-8") as f:
        json.dump(task_list, f, indent=4, ensure_ascii=False)

    print(f" اطلاعات تمام وظایف در فایل«{output_filename}» ذخیره شد.")

def print_schedule(tasks):
    for task in tasks:
        print(f"Task {task.task_id}: Start Time: {task.start_time}, End Time: {task.end_time}, Execution Time: {task.execution_time}, Deadline: {task.deadline}, parent: {task.parent_id}")

input_file = "input.json"
tasks = read_json(input_file)
scheduled_tasks = schedule_tasks(tasks)
write_all_tasks_to_file(scheduled_tasks)



