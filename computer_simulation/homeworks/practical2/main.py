import numpy as np
import random


SIM_TIME = 360


steak_types = [
    {"name": "Rare", "mean": 5, "var": 1, "prob": 0.18},
    {"name": "Medium", "mean": 10, "var": 2, "prob": 0.45},
    {"name": "Well-done", "mean": 15, "var": 3, "prob": 0.27},
    {"name": "Chef's Special", "mean": 12, "var": 2, "prob": 0.10},
]

normal_queue = []
special_queue = []

cook_timer = 0
chef_timer = 0
cook_busy = 0
chef_busy = 0

wait_times_normal = []
wait_times_special = []
queue_lengths = []

def choose_steak():
    probs = [x["prob"] for x in steak_types]
    choice = np.random.choice(len(steak_types), p=probs)
    steak = steak_types[choice]
    std = np.sqrt(steak["var"])
    while True:
        t = np.random.normal(steak["mean"], std)
        if t > 0:
            break
    return steak["name"], int(round(t))

for minute in range(SIM_TIME + 1):
    # print('---------------------------')
    # print(minute,cook_timer,chef_timer)
    queue_lengths.append(len(normal_queue) + len(special_queue))
    if random.random() < (1 - np.exp(-0.2)):
        steak_name, prep_time = choose_steak()
        customer = {"arrival": minute, "prep_time": prep_time}

        if steak_name == "Chef's Special":
            special_queue.append(customer)
        else:
            normal_queue.append(customer)

    if cook_timer == 0 and normal_queue:
        customer = normal_queue.pop(0)
        wait = minute - customer["arrival"]
        wait_times_normal.append(wait)
        cook_timer = customer["prep_time"]
        cook_busy += cook_timer

    if chef_timer == 0:
        if special_queue:
            customer = special_queue.pop(0)
            wait = minute - customer["arrival"]
            wait_times_special.append(wait)
            chef_timer = customer["prep_time"]
            chef_busy += chef_timer
        elif len(normal_queue) > 8:
            customer = normal_queue.pop(0)
            wait = minute - customer["arrival"]
            wait_times_normal.append(wait)
            chef_timer = customer["prep_time"]
            chef_busy += chef_timer

    if cook_timer > 0:
        cook_timer -= 1
    if chef_timer > 0:
        chef_timer -= 1

def avg(lst):
    sum_lst = sum(lst)
    len_lst = len(lst)
    out = sum_lst / len_lst
    if out:
        return out
    else:
        return 0

print(" میانگین زمان انتظار سفارش‌های عادی:", round(avg(wait_times_normal), 2), "دقیقه")
print(" میانگین زمان انتظار سفارش‌های ویژه:", round(avg(wait_times_special), 2), "دقیقه")
print(" میانگین طول صف:", round(avg(queue_lengths), 2))
print(" کارایی آشپز:", round(100 * cook_busy / SIM_TIME, 2), "%")
print(" کارایی سرآشپز:", round(100 * chef_busy / SIM_TIME, 2), "%")
