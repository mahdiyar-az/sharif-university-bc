import numpy as np
import pandas as pd
from matplotlib import pyplot as plt

arrival_time = np.array([0,5,11,18,25,31,33,45,50])
service_time = np.array([14,8,5,13,9,6,7,10,15])
time_service_begin = np.array([-1,-1,-1,-1,-1,-1,-1,-1,-1])
time_service_end = np.array([-1,-1,-1,-1,-1,-1,-1,-1,-1])
priority = np.array([1,2,3,1,2,3,3,2,1])
time_1 = 0
time_2 = 0
while time_1 < 100 and time_2 < 100:
    i = 0
    chosen_i = -1
    if time_1<= time_2:
        min_time = time_1
    else:
        min_time = time_2
    while i < len(time_service_begin):
        if min_time>=arrival_time[i] and time_service_begin[i]==-1:
            if chosen_i == -1:
                chosen_i =i
            elif priority[i]<priority[chosen_i]:
                    chosen_i = i
        i = i+1

    if chosen_i == -1:
        if time_1 < time_2:
            time_1 = time_1+1
        elif time_2 < time_1:
            time_2 = time_2+1
        else:
            time_1 = time_1+1
            time_2 = time_2+1

        continue
    if time_1 <= time_2:
        time_service_begin[chosen_i] = time_1
        time_1 = time_1 + service_time[chosen_i]
        time_service_end[chosen_i] = time_1
    elif time_2 < time_1:
        time_service_begin[chosen_i] = time_2
        time_2 = time_2 + service_time[chosen_i]
        time_service_end[chosen_i] = time_2


time_since_last_arrival = ['-']
time_customer_wait_in_queue = []
time_customer_spends_in_system = []
idle_time_of_server = [0,5,0,4,11,0,0,0,0]
i = 0
part_5 = 0
last_used = 0
while i < len(time_service_begin):
    if i>0:
        time_since_last_arrival.append(arrival_time[i] - arrival_time[i-1])
    time_customer_wait_in_queue.append(time_service_begin[i]-arrival_time[i])
    part_5 = part_5+(time_service_begin[i]-arrival_time[i])
    time_customer_spends_in_system.append(time_service_end[i]-arrival_time[i])

    i = i+1

print('the answer of part 5 is : ', part_5/len(arrival_time))

data = {
    "customer": [1,2,3,4,5,6,7,8,9],
    "time since last arrival": time_since_last_arrival,
    "arrival time": arrival_time,
    "service time": service_time,
    "time service begin": time_service_begin,
    "time customer wait in queue": time_customer_wait_in_queue,
    "time service end": time_service_end,
    "time customer spends in system": time_customer_spends_in_system,
    "idle time of server": idle_time_of_server,

}


df = pd.DataFrame(data)

df.to_excel("question3_part2.xlsx", index=False)

print("فایل جدول در format Excel ساخته شد!")

i = 0
chart_x = []
chart_y = []
while i < 100:
    chart_x.append(i)
    j = 0
    counter = 0
    while j < len(arrival_time):
        if i >= arrival_time[j] and i < time_service_begin[j]:
            counter = counter+1
        j =j+1
    chart_y.append(counter)
    i = i+1


plt.scatter(chart_x, chart_y, color='blue')

plt.plot(chart_x, chart_y, color='red', linestyle='-')

plt.title('number of customer per time')
plt.ylabel('customer amount')
plt.xlabel('time')

plt.legend()
plt.show()