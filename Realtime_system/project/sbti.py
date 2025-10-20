def sbti_schedule(soft_tasks, cores):
    soft_tasks.sort(key=lambda t: t.execution / t.period, reverse=True)

    scheduled_tasks = []
    dropped_tasks = []

    for task in soft_tasks:
        scheduled = False
        best_core = None
        best_interval = None
        best_qos = 0

        for core in cores:
            for interval in core.get_slack_intervals():
                if task.execution <= interval[1] - interval[0]:
                    qos = calculate_advanced_task_qos(task, interval, core)
                    if qos > best_qos:
                        best_qos = qos
                        best_core = core
                        best_interval = interval

        if not best_core and task.execution > 0:
            best_core, best_interval = try_task_splitting(task, cores)
            if best_core:
                best_qos = calculate_advanced_task_qos(task, best_interval, best_core)

        if best_core and best_interval:
            best_core.schedule_soft_task(task, best_interval)
            scheduled_tasks.append(task)
            scheduled = True
        else:
            dropped_tasks.append(task)

    return scheduled_tasks, dropped_tasks


def calculate_task_qos(task, interval, core):
    start_time = interval[0]
    core_utilization = sum(t.execution / t.period for t in core.tasks)

    qos = 1.0 / (1.0 + start_time / 1000.0 + core_utilization)
    return qos


def calculate_advanced_task_qos(task, interval, core):
    start_time = interval[0]
    end_time = interval[1]
    execution_time = task.execution
    period = task.period

    core_utilization = sum(t.execution / t.period for t in core.tasks)

    soft_utilization = sum(t.execution / t.period for t in core.soft_tasks)

    time_factor = 1.0 / (1.0 + start_time / 1000.0)
    utilization_factor = 1.0 / (1.0 + core_utilization + soft_utilization)
    deadline_factor = 1.0 if end_time <= start_time + execution_time else 0.5
    efficiency_factor = execution_time / (end_time - start_time)

    qos = (
        0.3 * time_factor
        + 0.3 * utilization_factor
        + 0.2 * deadline_factor
        + 0.2 * efficiency_factor
    )

    return qos


def try_task_splitting(task, cores):
    min_split_size = max(1, task.execution // 4)

    for core in cores:
        for interval in core.get_slack_intervals():
            available_time = interval[1] - interval[0]
            if available_time >= min_split_size:
                split_task = type(task)(
                    task.id,
                    min(available_time, task.execution),
                    task.period,
                    task.deadline,
                    task.soft,
                )
                return core, interval

    return None, None
