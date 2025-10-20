#!/usr/bin/env python3

import json
import os
from collections import defaultdict

ALL_CORES = [8, 16, 32]
EFFICIENCIES = [25, 50, 75, 100]


def load_data():
    data = {}

    for cores in ALL_CORES:
        data[cores] = {}
        for eff in EFFICIENCIES:
            phase1_file = f"./output/phase1_output_{cores}cores_{eff}.json"
            phase2_file = f"./output/phase2_output_{cores}cores_{eff}.json"

            if os.path.exists(phase1_file):
                with open(phase1_file, "r") as f:
                    phase1_data = json.load(f)

                phase2_data = None
                if os.path.exists(phase2_file):
                    try:
                        with open(phase2_file, "r") as f:
                            phase2_data = json.load(f)
                    except:
                        phase2_data = None

                data[cores][eff] = {"phase1": phase1_data, "phase2": phase2_data}

    return data


def create_text_charts(data):
    charts = []
    charts.append("=" * 80)
    charts.append("نمودار مقایسه قابلیت زمانبندی (%)")
    charts.append("=" * 80)
    charts.append(
        f"{'هسته‌ها':<10} {'بازدهی':<10} {'فاز 1':<15} {'فاز 2':<15} {'بهتر':<10}"
    )
    charts.append("-" * 80)

    for cores in ALL_CORES:
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and p2_data:
                    p1_sched = (
                        p1_data.get("schedulability_metrics", {}).get(
                            "schedulability_ratio", 0
                        )
                        * 100
                    )
                    p2_sched = (
                        p2_data.get("schedulability_metrics", {}).get(
                            "schedulability_ratio", 0
                        )
                        * 100
                    )

                    better = (
                        "فاز 1"
                        if p1_sched > p2_sched
                        else "فاز 2" if p2_sched > p1_sched else "مساوی"
                    )

                    charts.append(
                        f"{cores:<10} {eff}%{'':<6} {p1_sched:<15.1f} {p2_sched:<15.1f} {better:<10}"
                    )

    charts.append("")
    charts.append("=" * 80)
    charts.append("نمودار مصرف انرژی (وات)")
    charts.append("=" * 80)
    charts.append(
        f"{'هسته‌ها':<10} {'بازدهی':<10} {'فاز 1':<15} {'فاز 2':<15} {'بهتر':<10}"
    )
    charts.append("-" * 80)

    for cores in ALL_CORES:
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and p2_data:
                    p1_power = p1_data.get("power_metrics", {}).get("total_power", 0)
                    p2_power = p2_data.get("power_metrics", {}).get("total_power", 0)

                    better = (
                        "فاز 2"
                        if p2_power < p1_power
                        else "فاز 1" if p1_power < p2_power else "مساوی"
                    )

                    charts.append(
                        f"{cores:<10} {eff}%{'':<6} {p1_power:<15.3f} {p2_power:<15.3f} {better:<10}"
                    )

    charts.append("")
    charts.append("=" * 80)
    charts.append("نمودار کیفیت سرویس")
    charts.append("=" * 80)
    charts.append(
        f"{'هسته‌ها':<10} {'بازدهی':<10} {'فاز 1':<15} {'فاز 2':<15} {'بهتر':<10}"
    )
    charts.append("-" * 80)

    for cores in ALL_CORES:
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and p2_data:
                    p1_qos = p1_data.get("qos_metrics", {}).get("average_system_qos", 0)
                    p2_qos = p2_data.get("qos_metrics", {}).get("average_system_qos", 0)

                    better = (
                        "فاز 1"
                        if p1_qos > p2_qos
                        else "فاز 2" if p2_qos > p1_qos else "مساوی"
                    )

                    charts.append(
                        f"{cores:<10} {eff}%{'':<6} {p1_qos:<15.3f} {p2_qos:<15.3f} {better:<10}"
                    )

    return charts


def create_ascii_architecture():
    architecture = []

    architecture.append("=" * 80)
    architecture.append("معماری سیستم زمانبندی بلادرنگ")
    architecture.append("=" * 80)
    architecture.append("")

    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                        ورودی سیستم                             │"
    )
    architecture.append(
        "│                    50 تسک (30 سخت + 20 نرم)                    │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    تولید تسک‌ها                                │"
    )
    architecture.append(
        "│                    الگوریتم UUniFast                          │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    تقسیم‌بندی تسک‌ها                           │"
    )
    architecture.append(
        "│              تسک‌های سخت (0-29) | تسک‌های نرم (30-49)         │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    فاز 1: WFD + SBTI                          │"
    )
    architecture.append(
        "│  ┌─────────────────┐              ┌─────────────────────────┐  │"
    )
    architecture.append(
        "│  │   WFD Mapping   │              │    SBTI Scheduling     │  │"
    )
    architecture.append(
        "│  │ Worst Fit Dec.  │              │ Slack-Based Task Ins.  │  │"
    )
    architecture.append(
        "│  │   تسک‌های سخت   │              │    تسک‌های نرم         │  │"
    )
    architecture.append(
        "│  └─────────────────┘              └─────────────────────────┘  │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    فاز 2: SFLA + Cuckoo                       │"
    )
    architecture.append(
        "│  ┌─────────────────┐              ┌─────────────────────────┐  │"
    )
    architecture.append(
        "│  │   SFLA Mapping  │              │   Cuckoo Scheduling    │  │"
    )
    architecture.append(
        "│  │ Shuffled Frog   │              │    Cuckoo Search       │  │"
    )
    architecture.append(
        "│  │ Leaping Algo.   │              │    تسک‌های نرم         │  │"
    )
    architecture.append(
        "│  └─────────────────┘              └─────────────────────────┘  │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    تحلیل و ارزیابی                             │"
    )
    architecture.append(
        "│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │"
    )
    architecture.append(
        "│  │ قابلیت      │  │ مصرف       │  │ کیفیت سرویس (QoS)      │  │"
    )
    architecture.append(
        "│  │ زمانبندی    │  │ انرژی      │  │                         │  │"
    )
    architecture.append(
        "│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │"
    )
    architecture.append(
        "└─────────────────┬───────────────────────────────────────────────┘"
    )
    architecture.append("                  │")
    architecture.append("                  ▼")
    architecture.append(
        "┌─────────────────────────────────────────────────────────────────┐"
    )
    architecture.append(
        "│                    خروجی نهایی                                 │"
    )
    architecture.append(
        "│              گزارش‌ها و نمودارهای تحلیلی                      │"
    )
    architecture.append(
        "└─────────────────────────────────────────────────────────────────┘"
    )
    architecture.append("")

    return architecture


def generate_comprehensive_report(data):
    report = []
    report.append("=" * 80)
    report.append("گزارش جامع سیستم زمانبندی بلادرنگ")
    report.append("=" * 80)
    report.append("تاریخ: " + str(os.popen("date").read().strip()))
    report.append("")
    report.append("📋 خلاصه کلی")
    report.append("-" * 40)
    report.append("این سیستم دو الگوریتم زمانبندی را پیاده‌سازی و مقایسه می‌کند:")
    report.append(
        "• فاز 1: WFD (Worst Fit Decreasing) + SBTI (Slack-Based Task Insertion)"
    )
    report.append("• فاز 2: SFLA (Shuffled Frog Leaping Algorithm) + Cuckoo Search")
    report.append("")
    report.append("پیکربندی‌های آزمایشی:")
    report.append("• تعداد هسته‌ها: 8, 16, 32")
    report.append("• سطوح بازدهی: 25%, 50%, 75%, 100%")
    report.append("• تعداد کل تسک‌ها: 50 (30 سخت + 20 نرم)")
    report.append("")
    report.append("📊 آمار کلی")
    report.append("-" * 40)

    total_tests = 0
    phase1_better_sched = 0
    phase2_better_sched = 0
    phase1_better_power = 0
    phase2_better_power = 0
    phase1_better_qos = 0
    phase2_better_qos = 0

    for cores in ALL_CORES:
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                total_tests += 1
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and p2_data:
                    p1_sched = p1_data.get("schedulability_metrics", {}).get(
                        "schedulability_ratio", 0
                    )
                    p2_sched = p2_data.get("schedulability_metrics", {}).get(
                        "schedulability_ratio", 0
                    )

                    if p1_sched > p2_sched:
                        phase1_better_sched += 1
                    elif p2_sched > p1_sched:
                        phase2_better_sched += 1

                    p1_power = p1_data.get("power_metrics", {}).get("total_power", 0)
                    p2_power = p2_data.get("power_metrics", {}).get("total_power", 0)

                    if p1_power < p2_power:
                        phase1_better_power += 1
                    elif p2_power < p1_power:
                        phase2_better_power += 1

                    p1_qos = p1_data.get("qos_metrics", {}).get("average_system_qos", 0)
                    p2_qos = p2_data.get("qos_metrics", {}).get("average_system_qos", 0)

                    if p1_qos > p2_qos:
                        phase1_better_qos += 1
                    elif p2_qos > p1_qos:
                        phase2_better_qos += 1

    report.append(f"• تعداد کل آزمایش‌ها: {total_tests}")
    report.append(f"• قابلیت زمانبندی - فاز 1 بهتر: {phase1_better_sched} مورد")
    report.append(f"• قابلیت زمانبندی - فاز 2 بهتر: {phase2_better_sched} مورد")
    report.append(f"• مصرف انرژی - فاز 1 بهتر: {phase1_better_power} مورد")
    report.append(f"• مصرف انرژی - فاز 2 بهتر: {phase2_better_power} مورد")
    report.append(f"• کیفیت سرویس - فاز 1 بهتر: {phase1_better_qos} مورد")
    report.append(f"• کیفیت سرویس - فاز 2 بهتر: {phase2_better_qos} مورد")
    report.append("")
    report.append("🔍 تحلیل تفصیلی")
    report.append("-" * 40)

    for cores in ALL_CORES:
        report.append(f"\n💻 {cores} هسته")
        report.append("=" * 20)

        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                report.append(f"\n📈 بازدهی {eff}%")
                report.append("-" * 15)

                if p1_data and p2_data:
                    p1_sched = (
                        p1_data.get("schedulability_metrics", {}).get(
                            "schedulability_ratio", 0
                        )
                        * 100
                    )
                    p2_sched = (
                        p2_data.get("schedulability_metrics", {}).get(
                            "schedulability_ratio", 0
                        )
                        * 100
                    )
                    p1_miss = (
                        p1_data.get("schedulability_metrics", {}).get(
                            "system_deadline_miss_rate", 0
                        )
                        * 100
                    )
                    p2_miss = (
                        p2_data.get("schedulability_metrics", {}).get(
                            "system_deadline_miss_rate", 0
                        )
                        * 100
                    )

                    p1_power = p1_data.get("power_metrics", {}).get("total_power", 0)
                    p2_power = p2_data.get("power_metrics", {}).get("total_power", 0)

                    p1_qos = p1_data.get("qos_metrics", {}).get("average_system_qos", 0)
                    p2_qos = p2_data.get("qos_metrics", {}).get("average_system_qos", 0)

                    report.append(f"🎯 قابلیت زمانبندی:")
                    report.append(
                        f"   فاز 1: {p1_sched:.1f}% (خطای ددلاین: {p1_miss:.1f}%)"
                    )
                    report.append(
                        f"   فاز 2: {p2_sched:.1f}% (خطای ددلاین: {p2_miss:.1f}%)"
                    )

                    report.append(f"⚡ مصرف انرژی:")
                    report.append(f"   فاز 1: {p1_power:.3f} وات")
                    report.append(f"   فاز 2: {p2_power:.3f} وات")

                    report.append(f"🌟 کیفیت سرویس:")
                    report.append(f"   فاز 1: {p1_qos:.3f}")
                    report.append(f"   فاز 2: {p2_qos:.3f}")

                    better_sched = (
                        "فاز 1"
                        if p1_sched > p2_sched
                        else "فاز 2" if p2_sched > p1_sched else "مساوی"
                    )
                    better_power = (
                        "فاز 1"
                        if p1_power < p2_power
                        else "فاز 2" if p2_power < p1_power else "مساوی"
                    )
                    better_qos = (
                        "فاز 1"
                        if p1_qos > p2_qos
                        else "فاز 2" if p2_qos > p1_qos else "مساوی"
                    )

                    report.append(f"🏆 برنده:")
                    report.append(f"   قابلیت زمانبندی: {better_sched}")
                    report.append(f"   مصرف انرژی: {better_power}")
                    report.append(f"   کیفیت سرویس: {better_qos}")
    report.append("\n" + "=" * 80)
    report.append("🎯 نتیجه‌گیری کلی")
    report.append("=" * 80)

    report.append("\n📋 خلاصه عملکرد:")
    report.append(
        f"• فاز 1 (WFD + SBTI) در {phase1_better_sched} مورد قابلیت زمانبندی بهتری داشت"
    )
    report.append(
        f"• فاز 2 (SFLA + Cuckoo) در {phase2_better_sched} مورد قابلیت زمانبندی بهتری داشت"
    )
    report.append(f"• فاز 1 در {phase1_better_power} مورد مصرف انرژی کمتری داشت")
    report.append(f"• فاز 2 در {phase2_better_power} مورد مصرف انرژی کمتری داشت")
    report.append(f"• فاز 1 در {phase1_better_qos} مورد کیفیت سرویس بهتری داشت")
    report.append(f"• فاز 2 در {phase2_better_qos} مورد کیفیت سرویس بهتری داشت")

    report.append("\n💡 توصیه‌ها:")
    if phase1_better_sched > phase2_better_sched:
        report.append("• برای قابلیت زمانبندی بالا، فاز 1 (WFD + SBTI) توصیه می‌شود")
    else:
        report.append("• برای قابلیت زمانبندی بالا، فاز 2 (SFLA + Cuckoo) توصیه می‌شود")

    if phase2_better_power > phase1_better_power:
        report.append("• برای مصرف انرژی کم، فاز 2 (SFLA + Cuckoo) توصیه می‌شود")
    else:
        report.append("• برای مصرف انرژی کم، فاز 1 (WFD + SBTI) توصیه می‌شود")

    report.append("\n🔧 بهبودهای پیشنهادی:")
    report.append("• پیاده‌سازی الگوریتم‌های هیبریدی")
    report.append("• بهینه‌سازی پارامترهای الگوریتم‌ها")
    report.append("• اضافه کردن الگوریتم‌های زمانبندی پیشرفته‌تر")
    report.append("• بهبود مدل مصرف انرژی")

    report.append("\n" + "=" * 80)
    report.append("پایان گزارش")
    report.append("=" * 80)

    return report


def main():
    print("🔄 بارگذاری داده‌ها...")
    data = load_data()

    print("📊 تولید نمودارهای متنی...")
    charts = create_text_charts(data)

    print("🏗️ تولید نمودار معماری...")
    architecture = create_ascii_architecture()

    print("📝 تولید گزارش جامع...")
    report = generate_comprehensive_report(data)

    print("💾 ذخیره فایل‌ها...")
    with open("./output/text_charts.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(charts))

    with open("./output/architecture_diagram.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(architecture))

    with open("./output/comprehensive_report_fa.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(report))
    print("\n" + "=" * 80)
    print("🎉 تحلیل کامل انجام شد!")
    print("=" * 80)

    print("\n📁 فایل‌های تولید شده:")
    print("• text_charts.txt - نمودارهای متنی")
    print("• architecture_diagram.txt - نمودار معماری")
    print("• comprehensive_report_fa.txt - گزارش جامع فارسی")

    print("\n📊 خلاصه نتایج:")
    for line in report[20:30]:
        print(line)

    print("\n" + "=" * 80)


if __name__ == "__main__":
    main()
