import matplotlib.pyplot as plt
import numpy as np

# داده‌ها: (نام تسک، [(شروع، مدت)، ...], [ددلاین‌ها])
tasks = [
    ("battery", [(3, 7),(22,7),(41,7)], [16, 32,48]),
    ("distance", [(16, 3), (35, 3)], [24, 48]),
    ("speed", [(0, 3), (19, 3), (38, 3)], [16, 32, 48]),
    ("motor status", [(10, 6), (29, 6)], [24, 48]),

]

fig, ax = plt.subplots(figsize=(12, 6))

for i, (task_name, intervals, deadlines) in enumerate(tasks):
    # رسم بلوک‌های زمانی
    ax.broken_barh(intervals, (i, 0.5), facecolors='tab:blue')

    # رسم چند ددلاین
    for deadline in deadlines:
        ax.axvline(
            x=deadline,
            ymin=(i) / len(tasks),
            ymax=(i+.7) / len(tasks),
            color='red',
            linestyle='--',
            linewidth=2
        )

ax.set_yticks([i + 0.3 for i in range(len(tasks))])
ax.set_yticklabels([task[0] for task in tasks])

ax.set_xticks(np.arange(0, 50, 2))


ax.grid(axis='x', linestyle='--', color='gray', alpha=0.6)
ax.tick_params(axis='y', length=0)
ax.set_xlabel('Time')

plt.tight_layout()
plt.savefig("output.png", dpi=700)
plt.show()
