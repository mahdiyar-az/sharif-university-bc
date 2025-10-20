import random
import numpy as np
def generate_customer_arrivals():
    arrival_times = [15, 20, 25, 30, 35]
    probabilities = [0.14, 0.22, 0.43, 0.17, 0.04]

    return np.random.choice(arrival_times, size=1, p=probabilities)[0]


def generate_service_times():
    service_times = [5, 15, 25, 35, 45]
    probabilities = [0.12, 0.35, 0.43, 0.06, 0.04]
    return np.random.choice(service_times, size=1, p=probabilities)[0]


def simulate_queue_one_taxi():
    # Simulation period (9:00 A.M. to 5:00 P.M.) is 480 minutes

    time_service_begin = []
    time_customer_wait_in_queue = []
    time_service_end = []
    time_customer_spend_in_system = []
    idle_time_of_server = []
    time  = 0
    idle_time_of_server.append(arrival_time[0])
    i = 0
    while i<len(arrival_time):
        if time<=arrival_time[i]:
            time_service_begin.append(arrival_time[i])
            time_customer_wait_in_queue.append(0)
            time_service_end.append(arrival_time[i]+service_time[i])
            time_customer_spend_in_system.append(service_time[i])
            time = arrival_time[i]+service_time[i]
        else:
            time_service_begin.append(time)
            time_customer_wait_in_queue.append(time-arrival_time[i])
            time_service_end.append(time+service_time[i])
            time_customer_spend_in_system.append(time-arrival_time[i]+service_time[i])
            time = time+service_time[i]
        if i>0:
            idle_time_of_server.append(max(arrival_time[i]-time_service_end[i-1],0))    
        i = i+1
    


    return time_service_begin,time_customer_wait_in_queue,time_service_end,time_customer_spend_in_system,idle_time_of_server

def simulate_queue_two_taxi():
    # Simulation period (9:00 A.M. to 5:00 P.M.) is 480 minutes

    time_service_begin = []
    time_customer_wait_in_queue = []
    time_service_end = []
    time_customer_spend_in_system = []
    idle_time_of_server = []
    time1  = 0
    time2 = 0
    i = 0
    idle_time_of_server.append(arrival_time[0])
    while i<len(arrival_time):
        if time1<= time2:

            if time1<=arrival_time[i]:
                time_service_begin.append(arrival_time[i])
                time_customer_wait_in_queue.append(0)
                time_service_end.append(arrival_time[i]+service_time[i])
                time_customer_spend_in_system.append(service_time[i])
                time1 = arrival_time[i]+service_time[i]
            else:
                time_service_begin.append(time1)
                time_customer_wait_in_queue.append(time1-arrival_time[i])
                time_service_end.append(time1+service_time[i])
                time_customer_spend_in_system.append(time1-arrival_time[i]+service_time[i])
                time1 = time1+service_time[i]
        else:
            if time2<=arrival_time[i]:
                time_service_begin.append(arrival_time[i])
                time_customer_wait_in_queue.append(0)
                time_service_end.append(arrival_time[i]+service_time[i])
                time_customer_spend_in_system.append(service_time[i])
                time2 = arrival_time[i]+service_time[i]
            else:
                time_service_begin.append(time2)
                time_customer_wait_in_queue.append(time2-arrival_time[i])
                time_service_end.append(time2+service_time[i])
                time_customer_spend_in_system.append(time2-arrival_time[i]+service_time[i])
                time2 = time1+service_time[i]

        if i>0:
            idle_time_of_server.append(max(arrival_time[i]-time_service_end[i-1],0))    
        i = i+1
    


    return time_service_begin,time_customer_wait_in_queue,time_service_end,time_customer_spend_in_system,idle_time_of_server

time_since_last_arrival=[]
arrival_time = []
service_time = []
time = 0
while time <= 480:
    a= generate_customer_arrivals()
    time = time + a
    if time> 480:
        break
    time_since_last_arrival.append(a)
    arrival_time.append(time)
    service_time.append(generate_service_times())



t1_time_service_begin,t1_time_customer_wait_in_queue,t1_time_service_end,t1_time_customer_spend_in_system,t1_idle_time_of_server = simulate_queue_one_taxi()
t2_time_service_begin,t2_time_customer_wait_in_queue,t2_time_service_end,t2_time_customer_spend_in_system,t2_idle_time_of_server = simulate_queue_two_taxi()
print('arrival_time : ',arrival_time)
print('arrival_time : ',service_time)
print('with one taxi')
print('t1_time_service_begin : ',t1_time_service_begin)
print('t1_time_service_end : ',t1_time_service_end)
print('t1_time_customer_wait_in_queue : ', t1_time_customer_wait_in_queue)
print('t1_time_customer_spend_in_system : ',t1_time_customer_spend_in_system)
print('t1_idle_time_of_server : ',t1_idle_time_of_server)
print('average waiting time : ',sum(t1_time_customer_wait_in_queue)/len(t1_time_customer_wait_in_queue))
print('average idle time : ',sum(t1_idle_time_of_server)/len(t1_idle_time_of_server))

print('with two taxi')
print('t1_time_service_begin : ',t2_time_service_begin)
print('t1_time_service_end : ',t2_time_service_end)
print('t1_time_customer_wait_in_queue : ', t2_time_customer_wait_in_queue)
print('t1_time_customer_spend_in_system : ',t2_time_customer_spend_in_system)
print('t1_idle_time_of_server : ',t2_idle_time_of_server)
print('average waiting time : ',sum(t2_time_customer_wait_in_queue)/len(t2_time_customer_wait_in_queue))
print('average idle time : ',sum(t2_idle_time_of_server)/len(t2_idle_time_of_server))
