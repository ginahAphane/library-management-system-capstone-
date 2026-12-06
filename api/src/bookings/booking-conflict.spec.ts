describe('Booking conflict', () => {
  const hasConflict = (a:any,b:any) => a.space===b.space && a.date===b.date && a.startTime < b.endTime && a.endTime > b.startTime;
  it('blocks overlap', () => expect(hasConflict({space:'Study Room 1',date:'2026-12-05',startTime:'10:00',endTime:'12:00'},{space:'Study Room 1',date:'2026-12-05',startTime:'11:00',endTime:'13:00'})).toBe(true));
  it('allows no overlap', () => expect(hasConflict({space:'Study Room 1',date:'2026-12-05',startTime:'10:00',endTime:'12:00'},{space:'Study Room 1',date:'2026-12-05',startTime:'12:00',endTime:'13:00'})).toBe(false));
});