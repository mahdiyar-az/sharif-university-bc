#!/usr/bin/env python3
"""
ایجاد نمودارهای ASCII برای نمایش نتایج
"""

import json
import os

def create_ascii_bar_chart(data, title, y_label, get_value_func):
    """ایجاد نمودار میله‌ای ASCII"""
    chart = []
    chart.append("=" * 80)
    chart.append(title)
    chart.append("=" * 80)
    chart.append("")
    
    # محاسبه مقادیر
    values = []
    labels = []
    
    for cores in [8, 16, 32]:
        for eff in [25, 50, 75, 100]:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]['phase1']
                p2_data = data[cores][eff]['phase2']
                
                if p1_data and p2_data:
                    p1_val = get_value_func(p1_data)
                    p2_val = get_value_func(p2_data)
                    
                    values.append((p1_val, p2_val))
                    labels.append(f"{cores} هسته - {eff}%")
    
    # پیدا کردن حداکثر مقدار برای نرمال‌سازی
    max_val = max(max(p1, p2) for p1, p2 in values) if values else 1
    
    # ایجاد نمودار
    for i, ((p1_val, p2_val), label) in enumerate(zip(values, labels)):
        chart.append(f"{label}:")
        
        # نرمال‌سازی برای نمایش (حداکثر 50 کاراکتر)
        p1_bar_len = int((p1_val / max_val) * 50) if max_val > 0 else 0
        p2_bar_len = int((p2_val / max_val) * 50) if max_val > 0 else 0
        
        chart.append(f"  فاز 1: {p1_val:.3f} {'█' * p1_bar_len}")
        chart.append(f"  فاز 2: {p2_val:.3f} {'█' * p2_bar_len}")
        chart.append("")
    
    return chart

def create_comparison_table(data):
    """ایجاد جدول مقایسه"""
    table = []
    table.append("=" * 100)
    table.append("جدول مقایسه جامع عملکرد الگوریتم‌ها")
    table.append("=" * 100)
    table.append("")
    
    # سربرگ جدول
    table.append(f"{'پیکربندی':<20} {'قابلیت زمانبندی':<25} {'مصرف انرژی':<20} {'کیفیت سرویس':<20}")
    table.append(f"{'':<20} {'فاز1':<12} {'فاز2':<12} {'فاز1':<10} {'فاز2':<10} {'فاز1':<10} {'فاز2':<10}")
    table.append("-" * 100)
    
    for cores in [8, 16, 32]:
        for eff in [25, 50, 75, 100]:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]['phase1']
                p2_data = data[cores][eff]['phase2']
                
                if p1_data and p2_data:
                    # قابلیت زمانبندی
                    p1_sched = p1_data.get('schedulability_metrics', {}).get('schedulability_ratio', 0) * 100
                    p2_sched = p2_data.get('schedulability_metrics', {}).get('schedulability_ratio', 0) * 100
                    
                    # مصرف انرژی
                    p1_power = p1_data.get('power_metrics', {}).get('total_power', 0)
                    p2_power = p2_data.get('power_metrics', {}).get('total_power', 0)
                    
                    # کیفیت سرویس
                    p1_qos = p1_data.get('qos_metrics', {}).get('average_system_qos', 0)
                    p2_qos = p2_data.get('qos_metrics', {}).get('average_system_qos', 0)
                    
                    config = f"{cores} هسته - {eff}%"
                    table.append(f"{config:<20} {p1_sched:<12.1f} {p2_sched:<12.1f} {p1_power:<10.3f} {p2_power:<10.3f} {p1_qos:<10.3f} {p2_qos:<10.3f}")
    
    return table

def create_performance_summary(data):
    """خلاصه عملکرد"""
    summary = []
    summary.append("=" * 80)
    summary.append("خلاصه عملکرد سیستم")
    summary.append("=" * 80)
    summary.append("")
    
    # آمار کلی
    total_tests = 0
    phase1_wins = {'sched': 0, 'power': 0, 'qos': 0}
    phase2_wins = {'sched': 0, 'power': 0, 'qos': 0}
    ties = {'sched': 0, 'power': 0, 'qos': 0}
    
    for cores in [8, 16, 32]:
        for eff in [25, 50, 75, 100]:
            if cores in data and eff in data[cores]:
                p1_data = data[cores][eff]['phase1']
                p2_data = data[cores][eff]['phase2']
                
                if p1_data and p2_data:
                    total_tests += 1
                    
                    # قابلیت زمانبندی
                    p1_sched = p1_data.get('schedulability_metrics', {}).get('schedulability_ratio', 0)
                    p2_sched = p2_data.get('schedulability_metrics', {}).get('schedulability_ratio', 0)
                    
                    if p1_sched > p2_sched:
                        phase1_wins['sched'] += 1
                    elif p2_sched > p1_sched:
                        phase2_wins['sched'] += 1
                    else:
                        ties['sched'] += 1
                    
                    # مصرف انرژی (کمتر بهتر است)
                    p1_power = p1_data.get('power_metrics', {}).get('total_power', 0)
                    p2_power = p2_data.get('power_metrics', {}).get('total_power', 0)
                    
                    if p1_power < p2_power:
                        phase1_wins['power'] += 1
                    elif p2_power < p1_power:
                        phase2_wins['power'] += 1
                    else:
                        ties['power'] += 1
                    
                    # کیفیت سرویس
                    p1_qos = p1_data.get('qos_metrics', {}).get('average_system_qos', 0)
                    p2_qos = p2_data.get('qos_metrics', {}).get('average_system_qos', 0)
                    
                    if p1_qos > p2_qos:
                        phase1_wins['qos'] += 1
                    elif p2_qos > p1_qos:
                        phase2_wins['qos'] += 1
                    else:
                        ties['qos'] += 1
    
    summary.append(f"📊 تعداد کل آزمایش‌ها: {total_tests}")
    summary.append("")
    summary.append("🏆 نتایج مقایسه:")
    summary.append(f"   قابلیت زمانبندی:")
    summary.append(f"     فاز 1 برنده: {phase1_wins['sched']} مورد")
    summary.append(f"     فاز 2 برنده: {phase2_wins['sched']} مورد")
    summary.append(f"     مساوی: {ties['sched']} مورد")
    summary.append("")
    summary.append(f"   مصرف انرژی:")
    summary.append(f"     فاز 1 برنده: {phase1_wins['power']} مورد")
    summary.append(f"     فاز 2 برنده: {phase2_wins['power']} مورد")
    summary.append(f"     مساوی: {ties['power']} مورد")
    summary.append("")
    summary.append(f"   کیفیت سرویس:")
    summary.append(f"     فاز 1 برنده: {phase1_wins['qos']} مورد")
    summary.append(f"     فاز 2 برنده: {phase2_wins['qos']} مورد")
    summary.append(f"     مساوی: {ties['qos']} مورد")
    summary.append("")
    
    # نتیجه‌گیری
    summary.append("💡 نتیجه‌گیری:")
    if phase1_wins['sched'] > phase2_wins['sched']:
        summary.append("   • فاز 1 در قابلیت زمانبندی بهتر عمل کرد")
    elif phase2_wins['sched'] > phase1_wins['sched']:
        summary.append("   • فاز 2 در قابلیت زمانبندی بهتر عمل کرد")
    else:
        summary.append("   • هر دو فاز در قابلیت زمانبندی عملکرد مشابهی داشتند")
    
    if phase1_wins['power'] > phase2_wins['power']:
        summary.append("   • فاز 1 در مصرف انرژی بهتر عمل کرد")
    elif phase2_wins['power'] > phase1_wins['power']:
        summary.append("   • فاز 2 در مصرف انرژی بهتر عمل کرد")
    else:
        summary.append("   • هر دو فاز در مصرف انرژی عملکرد مشابهی داشتند")
    
    if phase1_wins['qos'] > phase2_wins['qos']:
        summary.append("   • فاز 1 در کیفیت سرویس بهتر عمل کرد")
    elif phase2_wins['qos'] > phase1_wins['qos']:
        summary.append("   • فاز 2 در کیفیت سرویس بهتر عمل کرد")
    else:
        summary.append("   • هر دو فاز در کیفیت سرویس عملکرد مشابهی داشتند")
    
    return summary

def load_data():
    """بارگذاری داده‌ها"""
    data = {}
    
    for cores in [8, 16, 32]:
        data[cores] = {}
        for eff in [25, 50, 75, 100]:
            phase1_file = f"./output/phase1_output_{cores}cores_{eff}.json"
            phase2_file = f"./output/phase2_output_{cores}cores_{eff}.json"
            
            if os.path.exists(phase1_file):
                with open(phase1_file, 'r') as f:
                    phase1_data = json.load(f)
                
                phase2_data = None
                if os.path.exists(phase2_file):
                    try:
                        with open(phase2_file, 'r') as f:
                            phase2_data = json.load(f)
                    except:
                        phase2_data = None
                
                data[cores][eff] = {
                    'phase1': phase1_data,
                    'phase2': phase2_data
                }
    
    return data

def main():
    """تابع اصلی"""
    print("🔄 بارگذاری داده‌ها...")
    data = load_data()
    
    print("📊 ایجاد نمودارهای ASCII...")
    
    # نمودار قابلیت زمانبندی
    sched_chart = create_ascii_bar_chart(
        data, 
        "نمودار قابلیت زمانبندی (%)", 
        "درصد",
        lambda d: d.get('schedulability_metrics', {}).get('schedulability_ratio', 0) * 100
    )
    
    # نمودار مصرف انرژی
    power_chart = create_ascii_bar_chart(
        data,
        "نمودار مصرف انرژی (وات)",
        "وات",
        lambda d: d.get('power_metrics', {}).get('total_power', 0)
    )
    
    # نمودار کیفیت سرویس
    qos_chart = create_ascii_bar_chart(
        data,
        "نمودار کیفیت سرویس",
        "QoS",
        lambda d: d.get('qos_metrics', {}).get('average_system_qos', 0)
    )
    
    # جدول مقایسه
    comparison_table = create_comparison_table(data)
    
    # خلاصه عملکرد
    performance_summary = create_performance_summary(data)
    
    # ترکیب تمام نمودارها
    all_charts = []
    all_charts.extend(sched_chart)
    all_charts.append("")
    all_charts.extend(power_chart)
    all_charts.append("")
    all_charts.extend(qos_chart)
    all_charts.append("")
    all_charts.extend(comparison_table)
    all_charts.append("")
    all_charts.extend(performance_summary)
    
    # ذخیره فایل
    with open('./output/ascii_charts.txt', 'w', encoding='utf-8') as f:
        f.write('\n'.join(all_charts))
    
    print("✅ نمودارهای ASCII تولید شدند!")
    print("📁 فایل: ascii_charts.txt")
    
    # نمایش خلاصه
    print("\n" + "=" * 80)
    print("خلاصه نتایج:")
    print("=" * 80)
    for line in performance_summary[-10:]:  # نمایش آخرین 10 خط
        print(line)

if __name__ == "__main__":
    main()
