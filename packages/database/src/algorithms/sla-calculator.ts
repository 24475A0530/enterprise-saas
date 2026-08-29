// Dynamic Multi-Tier SLA Escalation & Business Hours Matrix Calculator
export interface BusinessHoursSchedule {
  startHour: number; // 9 = 9 AM
  endHour: number;   // 17 = 5 PM
  workDays: number[]; // [1, 2, 3, 4, 5] = Mon-Fri
}

export class SlaCalculator {
  public static calculateResolutionDeadline(createdAt: Date, slaHours: number, schedule: BusinessHoursSchedule = { startHour: 9, endHour: 17, workDays: [1, 2, 3, 4, 5] }): Date {
    let remainingMinutes = slaHours * 60;
    const current = new Date(createdAt);

    while (remainingMinutes > 0) {
      const dayOfWeek = current.getDay();
      const currentHour = current.getHours();
      const currentMin = current.getMinutes();

      if (!schedule.workDays.includes(dayOfWeek) || currentHour >= schedule.endHour) {
        current.setDate(current.getDate() + 1);
        current.setHours(schedule.startHour, 0, 0, 0);
        continue;
      }

      if (currentHour < schedule.startHour) {
        current.setHours(schedule.startHour, 0, 0, 0);
      }

      const minutesLeftInDay = (schedule.endHour - current.getHours()) * 60 - current.getMinutes();
      if (remainingMinutes <= minutesLeftInDay) {
        current.setMinutes(current.getMinutes() + remainingMinutes);
        remainingMinutes = 0;
      } else {
        remainingMinutes -= minutesLeftInDay;
        current.setDate(current.getDate() + 1);
        current.setHours(schedule.startHour, 0, 0, 0);
      }
    }

    return current;
  }
}
