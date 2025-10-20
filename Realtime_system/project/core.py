class core:
    def __init__(self):
        self.tasks = []
        self.soft_tasks = []
        self.schedule = []
        self.hyperperiod = 0
        self.slack = []
        self.schedulable = True
        self.deadline_misses = 0
        self.total_instances = 0

    def add_task(self, task):
        self.tasks.append(task)

    def is_schedulable(self):
        if not self.tasks:
            return True

        total_utilization = sum(task.execution / task.period for task in self.tasks)
        liu_layland_test = total_utilization <= 1.0

        response_time_test = self.response_time_analysis()

        deadline_miss_test = self.deadline_miss_rate_test()

        return liu_layland_test and response_time_test and deadline_miss_test

    def check_schedulability(self):
        self.schedulable = self.is_schedulable()
        return self.schedulable

    def total_load(self):
        return sum(t.execution for t, _ in self.schedule)

    def calculate_hyperperiod(self):
        from math import gcd
        from functools import reduce

        def lcm(a, b):
            return a * b // gcd(a, b)

        periods = [task.period for task in self.tasks]
        exec = [task.execution for task in self.tasks]
        self.hyperperiod = reduce(lcm, periods) if periods else 0

    def generate_jobs(self):
        self.jobs = []
        for task in self.tasks:
            for t in range(0, self.hyperperiod, task.period):
                self.jobs.append(
                    {
                        "release": t,
                        "deadline": t + task.deadline,
                        "execution": task.execution,
                        "task": task,
                    }
                )

    def get_slack(self):
        current_time = 0

        for task2 in self.schedule:
            if current_time < task2["start"]:
                self.slack.append({"start": current_time, "end": task2["start"]})
                current_time = task2["end"]
            elif current_time < task2["end"]:
                current_time = task2["end"]
        if current_time < self.hyperperiod:
            self.slack.append({"start": current_time, "end": self.hyperperiod})
        return current_time

    def edf_schedule(self):
        time = 0
        self.schedule = []
        ready_jobs = []
        remaining = {}
        self.deadline_misses = 0
        self.total_instances = 0

        self.jobs = sorted(self.jobs, key=lambda j: j["release"])
        job_idx = 0
        current_job = None
        current_start = None

        while job_idx < len(self.jobs) or ready_jobs or current_job:
            for job in ready_jobs:
                if time > job["deadline"]:
                    self.deadline_misses += 1
                    ready_jobs.remove(job)
                    if job in remaining:
                        del remaining[job["task"]]

            if current_job and time > current_job["deadline"]:
                self.deadline_misses += 1
                if current_job in ready_jobs:
                    ready_jobs.remove(current_job)
                if current_job["task"] in remaining:
                    del remaining[current_job["task"]]
                current_job = None
                current_start = None

            while job_idx < len(self.jobs) and self.jobs[job_idx]["release"] <= time:
                job = self.jobs[job_idx]
                ready_jobs.append(job)
                remaining[job["task"]] = job["execution"]
                self.total_instances += 1
                job_idx += 1

            if ready_jobs:
                ready_jobs.sort(key=lambda j: j["deadline"])
                next_job = ready_jobs[0]
            else:
                next_job = None

            if current_job != next_job:
                if current_job is not None:
                    self.schedule.append(
                        {
                            "start": current_start,
                            "end": time,
                            "exec": time - current_start,
                            "task_id": current_job["task"].id,
                        }
                    )
                current_job = next_job
                current_start = time

            if current_job is None:
                if job_idx < len(self.jobs):
                    time = self.jobs[job_idx]["release"]
                else:
                    break
            else:
                time_to_finish = remaining[current_job["task"]]
                if job_idx < len(self.jobs):
                    time_to_next_release = self.jobs[job_idx]["release"] - time
                else:
                    time_to_next_release = float("inf")

                delta = min(time_to_finish, time_to_next_release)
                time += delta
                remaining[current_job["task"]] -= delta

                if remaining[current_job["task"]] == 0:
                    ready_jobs.remove(current_job)
                    self.schedule.append(
                        {
                            "start": current_start,
                            "end": time,
                            "exec": time - current_start,
                            "task_id": current_job["task"].id,
                        }
                    )
                    current_job = None
                    current_start = None

    def get_earliest_start_time(self, task):
        self.get_slack()
        for task2 in self.slack:
            if task.execution <= task2["end"] - task2["start"]:
                return task2["start"]

    def get_slack_intervals(self):
        slack = []
        if not self.schedule:
            slack.append((0, self.hyperperiod))
            return slack

        prev_end = 0
        for item in self.schedule:
            if item["start"] > prev_end:
                slack.append((prev_end, item["start"]))
            prev_end = max(prev_end, item["end"])
        if prev_end < self.hyperperiod:
            slack.append((prev_end, self.hyperperiod))
        return slack

    def schedule_soft_task(self, task, interval):
        start, end = interval
        self.soft_tasks.append(task)
        self.schedule.append(
            {"start": start, "end": start + task.execution, "exec": task.execution}
        )

        self.schedule = sorted(self.schedule, key=lambda x: x["start"])

    def response_time_analysis(self):
        if not self.tasks:
            return True

        for task in self.tasks:
            if hasattr(task, "critical") and task.critical:
                wcrt = self.calculate_worst_case_response_time(task)
                if wcrt > task.deadline:
                    return False
        return True

    def deadline_miss_rate_test(self):
        if self.total_instances == 0:
            return True
        miss_rate = self.deadline_misses / self.total_instances
        return miss_rate <= 0.05

    def calculate_worst_case_response_time(self, task):
        interference = 0
        for other_task in self.tasks:
            if other_task != task:
                interference += other_task.execution
        return task.execution + interference

    def get_schedulability_metrics(self):
        deadline_miss_rate = (
            self.deadline_misses / self.total_instances
            if self.total_instances > 0
            else 0
        )
        total_utilization = sum(task.execution / task.period for task in self.tasks)

        return {
            "schedulable": self.schedulable,
            "total_utilization": total_utilization,
            "deadline_misses": self.deadline_misses,
            "total_instances": self.total_instances,
            "deadline_miss_rate": deadline_miss_rate,
            "hyperperiod": self.hyperperiod,
            "response_time_test": self.response_time_analysis(),
            "deadline_miss_test": self.deadline_miss_rate_test(),
            "liu_layland_test": total_utilization <= 1.0,
        }
