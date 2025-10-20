import matplotlib.pyplot as plt
import numpy as np


def chop(tasks,header):
    fig, ax = plt.subplots(figsize=(12, 6))

    for i, (task_name, intervals, deadlines) in enumerate(tasks):
        ax.broken_barh(intervals, (i, 0.8), facecolors='tab:blue')

        for idx, deadline in enumerate(deadlines):

            if idx % 2 == 0:
                color = '#ff1111'
                line = '--'
            else:
                color = '#00000078'
                line = 'solid'
            ax.axvline(
                x=deadline,
                ymin=(i) / len(tasks),
                ymax=(i+.7) / len(tasks),
                color=color,
                linestyle=line,
                linewidth=2
            )

    ax.set_yticks([i + 0.4 for i in range(len(tasks))])
    ax.set_yticklabels([task[0] for task in tasks])

    ax.set_xticks(np.arange(0,50, 2))
    ax.grid(axis='x', linestyle='--', color='gray', alpha=0.6)
    ax.tick_params(axis='y', length=0)

    ax.set_xlabel('Time', fontsize=12)
    ax.set_title(header, fontsize=14)

    plt.tight_layout()
    plt.savefig(f"{header}.png", dpi=300)
    plt.show()
tasks_edf = [
    ("Task 4", [(0, 4), (16, 4), (32, 4)], [14, 16, 30, 32, 46, 48]),
    ("Task 3", [(10, 4), (27, 4)], [20, 24, 44, 48]),
    ("Task 2", [(7, 3), (20, 3), (36, 3)], [16, 16, 32, 32, 48, 48]),
    ("Task 1", [(4, 3), (24, 3)], [15, 24, 39, 48]),

]
tasks_RM = [
    ("Task 4", [(3, 4), (19, 4), (35, 4)], [14, 16, 30, 32, 46, 48]),
    ("Task 3", [(10, 4), (27, 4)], [20, 24, 44, 48]),
    ("Task 2", [(0, 3), (16, 3), (32, 3)], [16, 16, 32, 32, 48, 48]),
    ("Task 1", [(7, 3), (24, 3)], [15, 24, 39, 48]),

]
tasks_DM = [
    ("Task 4", [(0, 4), (16, 4), (32, 4)], [14, 16, 30, 32, 46, 48]),
    ("Task 3", [(10, 4), (27, 4)], [20, 24, 44, 48]),
    ("Task 2", [(7, 3), (20, 3), (36, 3)], [16, 16, 32, 32, 48, 48]),
    ("Task 1", [(4, 3), (24, 3)], [15, 24, 39, 48]),

]
chop(tasks_edf, 'edf')
chop(tasks_RM, 'RM')
chop(tasks_DM, 'DM')

