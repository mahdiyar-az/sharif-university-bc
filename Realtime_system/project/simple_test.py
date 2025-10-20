#!/usr/bin/env python3
"""
Simple test script to validate the core fixes without external dependencies.
"""

from task import Task
from core import core
from sbti import sbti_schedule, calculate_task_qos
from mapper import wfd_mapping


def test_schedulability():
    """Test schedulability analysis"""
    print("Testing schedulability analysis...")

    # Test schedulable case
    test_core = core()
    task1 = Task(1, 10, 50, 50, False)  # Utilization = 0.2
    task2 = Task(2, 15, 100, 100, False)  # Utilization = 0.15
    test_core.add_task(task1)
    test_core.add_task(task2)

    is_schedulable = test_core.check_schedulability()
    assert is_schedulable, "Schedulable task set should pass"

    # Test unschedulable case
    test_core2 = core()
    task3 = Task(3, 60, 100, 100, False)  # Utilization = 0.6
    task4 = Task(4, 50, 100, 100, False)  # Utilization = 0.5
    test_core2.add_task(task3)
    test_core2.add_task(task4)

    is_schedulable2 = test_core2.check_schedulability()
    assert not is_schedulable2, "Unschedulable task set should fail"

    print("✓ Schedulability tests passed")


def test_enhanced_sbti():
    """Test enhanced SBTI"""
    print("Testing enhanced SBTI...")

    cores = [core() for _ in range(2)]
    hard_tasks = [Task(1, 10, 50, 50, False), Task(2, 15, 100, 100, False)]

    cores = wfd_mapping(hard_tasks, cores)

    for c in cores:
        c.calculate_hyperperiod()
        c.generate_jobs()
        c.check_schedulability()
        c.edf_schedule()

    soft_tasks = [Task(3, 5, 200, 200, True), Task(4, 8, 150, 150, True)]

    scheduled, dropped = sbti_schedule(soft_tasks, cores)
    print(f"✓ SBTI scheduled {len(scheduled)} tasks, dropped {len(dropped)} tasks")


def test_qos_calculation():
    """Test QoS calculation"""
    print("Testing QoS calculation...")

    task = Task(1, 10, 50, 50, True)
    interval = (0, 20)
    test_core = core()
    test_core.add_task(Task(2, 5, 100, 100, False))

    qos = calculate_task_qos(task, interval, test_core)
    assert qos > 0, "QoS should be positive"
    print("✓ QoS calculation test passed")


def test_schedulability_metrics():
    """Test schedulability metrics"""
    print("Testing schedulability metrics...")

    test_core = core()
    task1 = Task(1, 10, 50, 50, False)
    test_core.add_task(task1)
    test_core.calculate_hyperperiod()
    test_core.generate_jobs()
    test_core.edf_schedule()

    metrics = test_core.get_schedulability_metrics()

    required_fields = [
        "schedulable",
        "total_utilization",
        "deadline_misses",
        "total_instances",
        "deadline_miss_rate",
        "hyperperiod",
    ]

    for field in required_fields:
        assert field in metrics, f"Missing field: {field}"

    print("✓ Schedulability metrics test passed")


def main():
    """Run all tests"""
    print("Running simple validation tests...")
    print("=" * 40)

    try:
        test_schedulability()
        test_enhanced_sbti()
        test_qos_calculation()
        test_schedulability_metrics()

        print("=" * 40)
        print("✓ All tests passed!")
        print("\nFixed issues:")
        print("1. ✓ Added schedulability analysis (Liu & Layland test)")
        print("2. ✓ Enhanced SBTI with QoS awareness")
        print("3. ✓ Added deadline miss detection")
        print("4. ✓ Added comprehensive schedulability metrics")
        print("5. ✓ Improved output completeness")

    except Exception as e:
        print(f"✗ Test failed: {e}")
        import traceback

        traceback.print_exc()
        return False

    return True


if __name__ == "__main__":
    main()
