#!/usr/bin/env python3

import json
import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import Rectangle
import numpy as np
from collections import defaultdict

plt.rcParams["font.family"] = ["DejaVu Sans", "Arial Unicode MS", "Tahoma"]
plt.rcParams["axes.unicode_minus"] = False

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
                    data[cores][eff] = {
                        "phase1": json.load(f),
                        "phase2": json.load(f) if os.path.exists(phase2_file) else None,
                    }

    return data


def create_performance_comparison_chart(data):
    fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(15, 12))
    fig.suptitle("مقایسه عملکرد الگوریتم‌های زمانبندی", fontsize=16, fontweight="bold")
    ax1.set_title("نرخ خطای ددلاین (%)", fontsize=12)
    x_pos = np.arange(len(ALL_CORES))
    width = 0.35

    for i, eff in enumerate(EFFICIENCIES):
        phase1_rates = []
        phase2_rates = []

        for cores in ALL_CORES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "schedulability_metrics" in p1_data:
                    p1_rate = (
                        p1_data["schedulability_metrics"].get(
                            "system_deadline_miss_rate", 0
                        )
                        * 100
                    )
                else:
                    p1_rate = 0

                if p2_data and "schedulability_metrics" in p2_data:
                    p2_rate = (
                        p2_data["schedulability_metrics"].get(
                            "system_deadline_miss_rate", 0
                        )
                        * 100
                    )
                else:
                    p2_rate = 0

                phase1_rates.append(p1_rate)
                phase2_rates.append(p2_rate)

        ax1.bar(
            x_pos - width / 2, phase1_rates, width, label=f"فاز 1 - {eff}%", alpha=0.8
        )
        ax1.bar(
            x_pos + width / 2, phase2_rates, width, label=f"فاز 2 - {eff}%", alpha=0.8
        )

    ax1.set_xlabel("تعداد هسته‌ها")
    ax1.set_ylabel("نرخ خطای ددلاین (%)")
    ax1.set_xticks(x_pos)
    ax1.set_xticklabels(ALL_CORES)
    ax1.legend()
    ax1.grid(True, alpha=0.3)

    ax2.set_title("نرخ قابلیت زمانبندی (%)", fontsize=12)

    for i, eff in enumerate(EFFICIENCIES):
        phase1_rates = []
        phase2_rates = []

        for cores in ALL_CORES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "schedulability_metrics" in p1_data:
                    p1_rate = (
                        p1_data["schedulability_metrics"].get("schedulability_ratio", 0)
                        * 100
                    )
                else:
                    p1_rate = 0

                if p2_data and "schedulability_metrics" in p2_data:
                    p2_rate = (
                        p2_data["schedulability_metrics"].get("schedulability_ratio", 0)
                        * 100
                    )
                else:
                    p2_rate = 0

                phase1_rates.append(p1_rate)
                phase2_rates.append(p2_rate)

        ax2.bar(
            x_pos - width / 2, phase1_rates, width, label=f"فاز 1 - {eff}%", alpha=0.8
        )
        ax2.bar(
            x_pos + width / 2, phase2_rates, width, label=f"فاز 2 - {eff}%", alpha=0.8
        )

    ax2.set_xlabel("تعداد هسته‌ها")
    ax2.set_ylabel("نرخ قابلیت زمانبندی (%)")
    ax2.set_xticks(x_pos)
    ax2.set_xticklabels(ALL_CORES)
    ax2.legend()
    ax2.grid(True, alpha=0.3)

    ax3.set_title("مصرف انرژی کل (وات)", fontsize=12)

    for i, eff in enumerate(EFFICIENCIES):
        phase1_power = []
        phase2_power = []

        for cores in ALL_CORES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "power_metrics" in p1_data:
                    p1_power = p1_data["power_metrics"].get("total_power", 0)
                else:
                    p1_power = 0

                if p2_data and "power_metrics" in p2_data:
                    p2_power = p2_data["power_metrics"].get("total_power", 0)
                else:
                    p2_power = 0

                phase1_power.append(p1_power)
                phase2_power.append(p2_power)

        ax3.bar(
            x_pos - width / 2, phase1_power, width, label=f"فاز 1 - {eff}%", alpha=0.8
        )
        ax3.bar(
            x_pos + width / 2, phase2_power, width, label=f"فاز 2 - {eff}%", alpha=0.8
        )

    ax3.set_xlabel("تعداد هسته‌ها")
    ax3.set_ylabel("مصرف انرژی (وات)")
    ax3.set_xticks(x_pos)
    ax3.set_xticklabels(ALL_CORES)
    ax3.legend()
    ax3.grid(True, alpha=0.3)

    ax4.set_title("کیفیت سرویس متوسط", fontsize=12)

    for i, eff in enumerate(EFFICIENCIES):
        phase1_qos = []
        phase2_qos = []

        for cores in ALL_CORES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "qos_metrics" in p1_data:
                    p1_qos = p1_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p1_qos = 0

                if p2_data and "qos_metrics" in p2_data:
                    p2_qos = p2_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p2_qos = 0

                phase1_qos.append(p1_qos)
                phase2_qos.append(p2_qos)

        ax4.bar(
            x_pos - width / 2, phase1_qos, width, label=f"فاز 1 - {eff}%", alpha=0.8
        )
        ax4.bar(
            x_pos + width / 2, phase2_qos, width, label=f"فاز 2 - {eff}%", alpha=0.8
        )

    ax4.set_xlabel("تعداد هسته‌ها")
    ax4.set_ylabel("کیفیت سرویس")
    ax4.set_xticks(x_pos)
    ax4.set_xticklabels(ALL_CORES)
    ax4.legend()
    ax4.grid(True, alpha=0.3)

    plt.tight_layout()
    plt.savefig("./output/performance_comparison.png", dpi=300, bbox_inches="tight")
    plt.show()


def create_schedulability_heatmap(data):
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15, 6))
    fig.suptitle("نقشه حرارتی قابلیت زمانبندی", fontsize=16, fontweight="bold")
    phase1_matrix = []
    for cores in ALL_CORES:
        row = []
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores] and data[cores][eff]["phase1"]:
                p1_data = data[cores][eff]["phase1"]
                if "schedulability_metrics" in p1_data:
                    ratio = p1_data["schedulability_metrics"].get(
                        "schedulability_ratio", 0
                    )
                else:
                    ratio = 0
            else:
                ratio = 0
            row.append(ratio * 100)
        phase1_matrix.append(row)

    im1 = ax1.imshow(phase1_matrix, cmap="RdYlGn", aspect="auto", vmin=0, vmax=100)
    ax1.set_title("فاز 1: WFD + SBTI", fontsize=12)
    ax1.set_xlabel("بازدهی (%)")
    ax1.set_ylabel("تعداد هسته‌ها")
    ax1.set_xticks(range(len(EFFICIENCIES)))
    ax1.set_xticklabels(EFFICIENCIES)
    ax1.set_yticks(range(len(ALL_CORES)))
    ax1.set_yticklabels(ALL_CORES)

    for i in range(len(ALL_CORES)):
        for j in range(len(EFFICIENCIES)):
            text = ax1.text(
                j,
                i,
                f"{phase1_matrix[i][j]:.1f}%",
                ha="center",
                va="center",
                color="black",
                fontweight="bold",
            )

    plt.colorbar(im1, ax=ax1, label="نرخ قابلیت زمانبندی (%)")

    phase2_matrix = []
    for cores in ALL_CORES:
        row = []
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores] and data[cores][eff]["phase2"]:
                p2_data = data[cores][eff]["phase2"]
                if "schedulability_metrics" in p2_data:
                    ratio = p2_data["schedulability_metrics"].get(
                        "schedulability_ratio", 0
                    )
                else:
                    ratio = 0
            else:
                ratio = 0
            row.append(ratio * 100)
        phase2_matrix.append(row)

    im2 = ax2.imshow(phase2_matrix, cmap="RdYlGn", aspect="auto", vmin=0, vmax=100)
    ax2.set_title("فاز 2: SFLA + Cuckoo", fontsize=12)
    ax2.set_xlabel("بازدهی (%)")
    ax2.set_ylabel("تعداد هسته‌ها")
    ax2.set_xticks(range(len(EFFICIENCIES)))
    ax2.set_xticklabels(EFFICIENCIES)
    ax2.set_yticks(range(len(ALL_CORES)))
    ax2.set_yticklabels(ALL_CORES)

    for i in range(len(ALL_CORES)):
        for j in range(len(EFFICIENCIES)):
            text = ax2.text(
                j,
                i,
                f"{phase2_matrix[i][j]:.1f}%",
                ha="center",
                va="center",
                color="black",
                fontweight="bold",
            )

    plt.colorbar(im2, ax=ax2, label="نرخ قابلیت زمانبندی (%)")

    plt.tight_layout()
    plt.savefig("./output/schedulability_heatmap.png", dpi=300, bbox_inches="tight")
    plt.show()


def create_power_analysis_chart(data):
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15, 6))
    fig.suptitle("تحلیل مصرف انرژی", fontsize=16, fontweight="bold")
    ax1.set_title("مصرف انرژی بر اساس تعداد هسته‌ها", fontsize=12)

    for eff in EFFICIENCIES:
        phase1_power = []
        phase2_power = []

        for cores in ALL_CORES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "power_metrics" in p1_data:
                    p1_power = p1_data["power_metrics"].get("total_power", 0)
                else:
                    p1_power = 0

                if p2_data and "power_metrics" in p2_data:
                    p2_power = p2_data["power_metrics"].get("total_power", 0)
                else:
                    p2_power = 0

                phase1_power.append(p1_power)
                phase2_power.append(p2_power)

        ax1.plot(
            ALL_CORES,
            phase1_power,
            "o-",
            label=f"فاز 1 - {eff}%",
            linewidth=2,
            markersize=6,
        )
        ax1.plot(
            ALL_CORES,
            phase2_power,
            "s-",
            label=f"فاز 2 - {eff}%",
            linewidth=2,
            markersize=6,
        )

    ax1.set_xlabel("تعداد هسته‌ها")
    ax1.set_ylabel("مصرف انرژی کل (وات)")
    ax1.legend()
    ax1.grid(True, alpha=0.3)

    ax2.set_title("توزیع مصرف انرژی (هسته‌های مختلف)", fontsize=12)

    sample_cores = 16
    sample_eff = 75

    if sample_cores in data and sample_eff in data[sample_cores]:
        p1_data = data[sample_cores][sample_eff]["phase1"]
        p2_data = data[sample_cores][sample_eff]["phase2"]

        if (
            p1_data
            and "power_metrics" in p1_data
            and "cores" in p1_data["power_metrics"]
        ):
            p1_core_powers = [
                core["total_power"] for core in p1_data["power_metrics"]["cores"]
            ]
        else:
            p1_core_powers = []

        if (
            p2_data
            and "power_metrics" in p2_data
            and "cores" in p2_data["power_metrics"]
        ):
            p2_core_powers = [
                core["total_power"] for core in p2_data["power_metrics"]["cores"]
            ]
        else:
            p2_core_powers = []

        if p1_core_powers and p2_core_powers:
            x = range(len(p1_core_powers))
            width = 0.35

            ax2.bar(
                [i - width / 2 for i in x],
                p1_core_powers,
                width,
                label="فاز 1",
                alpha=0.8,
            )
            ax2.bar(
                [i + width / 2 for i in x],
                p2_core_powers,
                width,
                label="فاز 2",
                alpha=0.8,
            )

            ax2.set_xlabel("شماره هسته")
            ax2.set_ylabel("مصرف انرژی (وات)")
            ax2.legend()
            ax2.grid(True, alpha=0.3)

    plt.tight_layout()
    plt.savefig("./output/power_analysis.png", dpi=300, bbox_inches="tight")
    plt.show()


def create_qos_analysis_chart(data):
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15, 6))
    fig.suptitle("تحلیل کیفیت سرویس (QoS)", fontsize=16, fontweight="bold")
    ax1.set_title("کیفیت سرویس بر اساس بازدهی", fontsize=12)

    for cores in ALL_CORES:
        phase1_qos = []
        phase2_qos = []

        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "qos_metrics" in p1_data:
                    p1_qos = p1_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p1_qos = 0

                if p2_data and "qos_metrics" in p2_data:
                    p2_qos = p2_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p2_qos = 0

                phase1_qos.append(p1_qos)
                phase2_qos.append(p2_qos)

        ax1.plot(
            EFFICIENCIES,
            phase1_qos,
            "o-",
            label=f"فاز 1 - {cores} هسته",
            linewidth=2,
            markersize=6,
        )
        ax1.plot(
            EFFICIENCIES,
            phase2_qos,
            "s-",
            label=f"فاز 2 - {cores} هسته",
            linewidth=2,
            markersize=6,
        )

    ax1.set_xlabel("بازدهی (%)")
    ax1.set_ylabel("کیفیت سرویس متوسط")
    ax1.legend()
    ax1.grid(True, alpha=0.3)

    ax2.set_title("مقایسه کیفیت سرویس", fontsize=12)

    qos_comparison = []
    labels = []

    for cores in ALL_CORES:
        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                if p1_data and "qos_metrics" in p1_data:
                    p1_qos = p1_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p1_qos = 0

                if p2_data and "qos_metrics" in p2_data:
                    p2_qos = p2_data["qos_metrics"].get("average_system_qos", 0)
                else:
                    p2_qos = 0

                qos_comparison.append([p1_qos, p2_qos])
                labels.append(f"{cores} هسته\n{eff}%")

    if qos_comparison:
        qos_array = np.array(qos_comparison)
        x = np.arange(len(labels))
        width = 0.35

        ax2.bar(x - width / 2, qos_array[:, 0], width, label="فاز 1", alpha=0.8)
        ax2.bar(x + width / 2, qos_array[:, 1], width, label="فاز 2", alpha=0.8)

        ax2.set_xlabel("پیکربندی سیستم")
        ax2.set_ylabel("کیفیت سرویس")
        ax2.set_xticks(x)
        ax2.set_xticklabels(labels, rotation=45, ha="right")
        ax2.legend()
        ax2.grid(True, alpha=0.3)

    plt.tight_layout()
    plt.savefig("./output/qos_analysis.png", dpi=300, bbox_inches="tight")
    plt.show()


def create_system_architecture_diagram():
    fig, ax = plt.subplots(1, 1, figsize=(16, 10))
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis("off")
    ax.text(
        5,
        9.5,
        "معماری سیستم زمانبندی بلادرنگ",
        fontsize=20,
        fontweight="bold",
        ha="center",
    )

    ax.add_patch(
        Rectangle(
            (0.5, 7), 4, 1.5, facecolor="lightblue", edgecolor="black", linewidth=2
        )
    )
    ax.text(2.5, 7.75, "فاز 1: WFD + SBTI", fontsize=14, fontweight="bold", ha="center")
    ax.text(
        2.5,
        7.4,
        "• WFD: Worst Fit Decreasing\n• SBTI: Slack-Based Task Insertion",
        fontsize=10,
        ha="center",
    )

    ax.add_patch(
        Rectangle(
            (5.5, 7), 4, 1.5, facecolor="lightgreen", edgecolor="black", linewidth=2
        )
    )
    ax.text(
        7.5, 7.75, "فاز 2: SFLA + Cuckoo", fontsize=14, fontweight="bold", ha="center"
    )
    ax.text(
        7.5,
        7.4,
        "• SFLA: Shuffled Frog Leaping\n• Cuckoo: Cuckoo Search",
        fontsize=10,
        ha="center",
    )

    ax.add_patch(
        Rectangle(
            (4, 5.5), 2, 1, facecolor="lightyellow", edgecolor="black", linewidth=2
        )
    )
    ax.text(
        5,
        6,
        "ورودی\n50 تسک\n(30 سخت + 20 نرم)",
        fontsize=12,
        fontweight="bold",
        ha="center",
    )

    ax.add_patch(
        Rectangle(
            (4, 3.5), 2, 1, facecolor="lightcoral", edgecolor="black", linewidth=2
        )
    )
    ax.text(
        5,
        4,
        "خروجی\n• قابلیت زمانبندی\n• مصرف انرژی\n• کیفیت سرویس",
        fontsize=12,
        fontweight="bold",
        ha="center",
    )

    ax.add_patch(
        Rectangle(
            (1, 1.5), 8, 1.5, facecolor="lightgray", edgecolor="black", linewidth=2
        )
    )
    ax.text(5, 2.5, "پیکربندی‌های آزمایشی", fontsize=14, fontweight="bold", ha="center")
    ax.text(
        5,
        2.1,
        "• هسته‌ها: 8, 16, 32\n• بازدهی: 25%, 50%, 75%, 100%",
        fontsize=12,
        ha="center",
    )

    ax.arrow(5, 5.5, 0, -0.8, head_width=0.1, head_length=0.1, fc="black", ec="black")
    ax.arrow(2.5, 7, 0, -0.8, head_width=0.1, head_length=0.1, fc="black", ec="black")
    ax.arrow(7.5, 7, 0, -0.8, head_width=0.1, head_length=0.1, fc="black", ec="black")
    ax.arrow(2.5, 6.2, 0, -0.5, head_width=0.1, head_length=0.1, fc="black", ec="black")
    ax.arrow(7.5, 6.2, 0, -0.5, head_width=0.1, head_length=0.1, fc="black", ec="black")

    plt.tight_layout()
    plt.savefig("./output/system_architecture.png", dpi=300, bbox_inches="tight")
    plt.show()


def generate_comprehensive_report(data):
    report = []
    report.append("# گزارش جامع سیستم زمانبندی بلادرنگ")
    report.append("=" * 50)
    report.append("")
    report.append("## خلاصه کلی")
    report.append("")
    report.append("این سیستم دو الگوریتم زمانبندی را پیاده‌سازی و مقایسه می‌کند:")
    report.append(
        "- **فاز 1**: WFD (Worst Fit Decreasing) + SBTI (Slack-Based Task Insertion)"
    )
    report.append("- **فاز 2**: SFLA (Shuffled Frog Leaping Algorithm) + Cuckoo Search")
    report.append("")
    report.append("## نتایج کلی")
    report.append("")

    total_tests = 0
    phase1_better = 0
    phase2_better = 0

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
                        phase1_better += 1
                    elif p2_sched > p1_sched:
                        phase2_better += 1

    report.append(f"- تعداد کل آزمایش‌ها: {total_tests}")
    report.append(f"- فاز 1 بهتر: {phase1_better} مورد")
    report.append(f"- فاز 2 بهتر: {phase2_better} مورد")
    report.append("")
    report.append("## تحلیل تفصیلی")
    report.append("")

    for cores in ALL_CORES:
        report.append(f"### {cores} هسته")
        report.append("")

        for eff in EFFICIENCIES:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]["phase1"]
                p2_data = data[cores][eff]["phase2"]

                report.append(f"#### بازدهی {eff}%")
                report.append("")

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

                    p1_power = p1_data.get("power_metrics", {}).get("total_power", 0)
                    p2_power = p2_data.get("power_metrics", {}).get("total_power", 0)

                    p1_qos = p1_data.get("qos_metrics", {}).get("average_system_qos", 0)
                    p2_qos = p2_data.get("qos_metrics", {}).get("average_system_qos", 0)

                    report.append(
                        f"- **قابلیت زمانبندی**: فاز 1: {p1_sched:.1f}% | فاز 2: {p2_sched:.1f}%"
                    )
                    report.append(
                        f"- **مصرف انرژی**: فاز 1: {p1_power:.3f}W | فاز 2: {p2_power:.3f}W"
                    )
                    report.append(
                        f"- **کیفیت سرویس**: فاز 1: {p1_qos:.3f} | فاز 2: {p2_qos:.3f}"
                    )
                    report.append("")

    report.append("## نتیجه‌گیری")
    report.append("")
    report.append("1. **قابلیت زمانبندی**: هر دو الگوریتم عملکرد مناسبی دارند")
    report.append("2. **مصرف انرژی**: فاز 2 معمولاً مصرف انرژی کمتری دارد")
    report.append("3. **کیفیت سرویس**: بستگی به پیکربندی سیستم دارد")
    report.append("4. **پیچیدگی**: فاز 2 پیچیده‌تر اما بهینه‌تر است")
    report.append("")
    with open("./output/comprehensive_report.md", "w", encoding="utf-8") as f:
        f.write("\n".join(report))

    return report


def main():
    print("بارگذاری داده‌ها...")
    data = load_data()

    print("تولید نمودار مقایسه عملکرد...")
    create_performance_comparison_chart(data)

    print("تولید نقشه حرارتی قابلیت زمانبندی...")
    create_schedulability_heatmap(data)

    print("تولید نمودار تحلیل مصرف انرژی...")
    create_power_analysis_chart(data)

    print("تولید نمودار تحلیل کیفیت سرویس...")
    create_qos_analysis_chart(data)

    print("تولید نمودار معماری سیستم...")
    create_system_architecture_diagram()

    print("تولید گزارش جامع...")
    report = generate_comprehensive_report(data)

    print("تمام نمودارها و گزارش‌ها تولید شدند!")
    print("فایل‌های تولید شده:")
    print("- performance_comparison.png")
    print("- schedulability_heatmap.png")
    print("- power_analysis.png")
    print("- qos_analysis.png")
    print("- system_architecture.png")
    print("- comprehensive_report.md")


if __name__ == "__main__":
    main()
