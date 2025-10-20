import matplotlib.pyplot as plt

import numpy as np
import pandas as pd

enter = np.array([2, 8, 11, 15, 21, 24, 31, 34], dtype=float)
remain_work = np.array([7, 8, 9, 7, 8, 5, 8, 6], dtype=float)
active_job = 0
time = 0
col_0 = []
col_1 = []
col_2 = []
col_3 = []
col_4 = []
col_5 = []
col_6 = []
col_7 = []
col_8 = []

chart_x = []
chart_y = []

while time < 62:
    print('---------------------------------------')
    print('time = ', time)
    print('remain_work = ', remain_work)
    active_job = 0
    i = 0
    col_0.append(time)
    col_1.append(remain_work[0])
    col_2.append(remain_work[1])
    col_3.append(remain_work[2])
    col_4.append(remain_work[3])
    col_5.append(remain_work[4])
    col_6.append(remain_work[5])
    col_7.append(remain_work[6])
    col_8.append(remain_work[7])



    i = 0
    while i < len(enter):
        if time >= enter[i] and remain_work[i] > 0:
            active_job = active_job + 1
        i = i+1
    chart_x.append(time)
    chart_y.append(active_job)
    i = 0
    while i < len(enter):
        if time >= enter[i] and remain_work[i] > 0:
            remain_work[i] = float(remain_work[i]) - (1/active_job)
            if remain_work[i] < 0:
                remain_work[i] = 0
        i = i+1


    time = time + 1

data = {
    "time": col_0,
    "customer 1": col_1,
    "customer 2": col_2,
    "customer 3": col_3,
    "customer 4": col_4,
    "customer 5": col_5,
    "customer 6": col_6,
    "customer 7": col_7,
    "customer 8": col_8,

}


df = pd.DataFrame(data)

df.to_excel("question2.xlsx", index=False)

print("فایل جدول در format Excel ساخته شد!")






plt.scatter(chart_x, chart_y, color='blue')

plt.plot(chart_x, chart_y, color='red', linestyle='-')

plt.title('number of customer per time')
plt.ylabel('customer amount')
plt.xlabel('time')

plt.legend()
plt.show()


