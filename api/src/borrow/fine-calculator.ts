export function calculateFine(dueDate: Date, returnDate: Date = new Date()): number {
  const diff = Math.ceil((returnDate.getTime() - new Date(dueDate).getTime()) / (1000*60*60*24));
  return diff > 0 ? diff * 5 : 0; // R5 per day late
}
export function calculateStreak(borrows: any[]): number {
  return borrows.filter(b => b.status === 'RETURNED').length;
}