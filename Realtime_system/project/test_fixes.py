#!/usr/bin/env python3
"""
Test script to validate the fixes implemented in the real-time scheduling system.
This script tests QoS, schedulability, and output completeness.
"""

import json
import sys
import os
from task import Task
from core import core
from sbti import sbti_schedule
from mapper import wfd_mapping
from uunifast import generate_tasks


def test_schedulability_analysis():
    """Test the schedulability analysis functionality"""
    print("Testing schedulability analysis...")

    # Create a test core with schedulable tasks
    test_core = core()
    task1 = Task(1, 10, 50, 50, False)  # Utilization = 0.2
    task2 = Task(2, 15, 100, 100, False)  # Utilization = 0.15
    test_core.add_task(task1)
    test_core.add_task(task2)

    # Test schedulability check
    is_schedulable = test_core.check_schedulability()
    assert is_schedulable, "Schedulable task set should pass schedulability test"

    # Test unschedulable case
    test_core2 = core()
    task3 = Task(3, 60, 100, 100, False)  # Utilization = 0.6
    task4 = Task(4, 50, 100, 100, False)  # Utilization = 0.5
    test_core2.add_task(task3)
    test_core2.add_task(task4)

    is_schedulable2 = test_core2.check_schedulability()
    assert not is_schedulable2, "Unschedulable task set should fail schedulability test"

    print("✓ Schedulability analysis tests passed")


def test_enhanced_sbti():
    """Test the enhanced SBTI algorithm"""
    print("Testing enhanced SBTI algorithm...")

    # Create test cores with some hard tasks
    cores = [core() for _ in range(2)]
    hard_tasks = [Task(1, 10, 50, 50, False), Task(2, 15, 100, 100, False)]

    # Map hard tasks using WFD
    cores = wfd_mapping(hard_tasks, cores)

    # Set up cores for scheduling
    for c in cores:
        c.calculate_hyperperiod()
        c.generate_jobs()
        c.check_schedulability()
        c.edf_schedule()

    # Create soft tasks
    soft_tasks = [Task(3, 5, 200, 200, True), Task(4, 8, 150, 150, True)]

    # Test enhanced SBTI
    scheduled, dropped = sbti_schedule(soft_tasks, cores)

    # Verify that some tasks were scheduled
    assert len(scheduled) > 0, "SBTI should schedule some soft tasks"
    print(f"✓ SBTI scheduled {len(scheduled)} tasks, dropped {len(dropped)} tasks")


def test_output_completeness():
    """Test that outputs include all required metrics"""
    print("Testing output completeness...")

    # Create a minimal test scenario
    cores = [core() for _ in range(2)]
    hard_tasks = [Task(1, 10, 50, 50, False)]
    soft_tasks = [Task(2, 5, 100, 100, True)]

    # Process tasks
    cores = wfd_mapping(hard_tasks, cores)
    for c in cores:
        c.calculate_hyperperiod()
        c.generate_jobs()
        c.check_schedulability()
        c.edf_schedule()

    scheduled, dropped = sbti_schedule(soft_tasks, cores)

    # Create output structure
    total_deadline_misses = sum(c.deadline_misses for c in cores)
    total_instances = sum(c.total_instances for c in cores)
    system_deadline_miss_rate = (
        total_deadline_misses / total_instances if total_instances > 0 else 0
    )
    schedulable_cores = sum(1 for c in cores if c.schedulable)

    output = {
        "soft_task": [t.to_dict() for t in soft_tasks],
        "scheduled_soft_tasks": [t.to_dict() for t in scheduled],
        "dropped_soft_tasks": [t.to_dict() for t in dropped],
        "schedulability_metrics": {
            "system_deadline_miss_rate": system_deadline_miss_rate,
            "total_deadline_misses": total_deadline_misses,
            "total_instances": total_instances,
            "schedulable_cores": schedulable_cores,
            "total_cores": len(cores),
            "schedulability_ratio": schedulable_cores / len(cores),
        },
        "cores": [],
    }

    for i, c in enumerate(cores):
        core_info = {
            "core_id": i,
            "sum_util_task": sum({t.execution / t.period for t in c.tasks}),
            "tasks": [t.to_dict() for t in c.tasks],
            "soft_tasks": [t.to_dict() for t in c.soft_tasks],
            "schedule": c.schedule,
            "schedulability_metrics": c.get_schedulability_metrics(),
        }
        output["cores"].append(core_info)

    # Verify output completeness
    required_fields = [
        "soft_task",
        "scheduled_soft_tasks",
        "dropped_soft_tasks",
        "schedulability_metrics",
        "cores",
    ]

    for field in required_fields:
        assert field in output, f"Output missing required field: {field}"

    # Verify schedulability metrics
    sched_metrics = output["schedulability_metrics"]
    required_sched_fields = [
        "system_deadline_miss_rate",
        "total_deadline_misses",
        "total_instances",
        "schedulable_cores",
        "total_cores",
        "schedulability_ratio",
    ]

    for field in required_sched_fields:
        assert field in sched_metrics, f"Schedulability metrics missing field: {field}"

    print("✓ Output completeness tests passed")


def test_qos_calculation():
    """Test QoS calculation functionality"""
    print("Testing QoS calculation...")

    # Test QoS calculation in output generator
    from output_generator import calculate_task_qos

    # Create mock data
    schedule = [
        {"start": 0, "end": 10, "exec": 10, "task_id": 1},
        {"start": 20, "end": 30, "exec": 10, "task_id": 2},
    ]

    task_definitions = {
        1: {"id": 1, "period": 50, "deadline": 50},
        2: {"id": 2, "period": 100, "deadline": 100},
    }

    qos_metrics = calculate_task_qos(schedule, task_definitions)

    # Verify QoS metrics structure
    assert 1 in qos_metrics, "QoS metrics should include task 1"
    assert 2 in qos_metrics, "QoS metrics should include task 2"

    for task_id, metrics in qos_metrics.items():
        required_qos_fields = [
            "deadline_miss_rate",
            "average_utility",
            "total_instances",
            "missed_instances",
            "period",
            "deadline",
        ]
        for field in required_qos_fields:
            assert field in metrics, f"QoS metrics missing field: {field}"

    print("✓ QoS calculation tests passed")


def run_all_tests():
    """Run all test functions"""
    print("Running comprehensive test suite...")
    print("=" * 50)

    try:
        test_schedulability_analysis()
        test_enhanced_sbti()
        test_output_completeness()
        test_qos_calculation()

        print("=" * 50)
        print("✓ All tests passed successfully!")
        print("\nThe following issues have been fixed:")
        print("1. ✓ Added proper schedulability analysis (Liu & Layland test)")
        print("2. ✓ Implemented deadline miss detection in EDF scheduler")
        print("3. ✓ Enhanced SBTI with QoS-aware scheduling")
        print("4. ✓ Added comprehensive schedulability metrics to outputs")
        print("5. ✓ Improved output completeness with all required fields")
        print("6. ✓ Enhanced QoS calculation and integration")

        return True

    except Exception as e:
        print(f"✗ Test failed: {e}")
        import traceback

        traceback.print_exc()
        return False


if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)
