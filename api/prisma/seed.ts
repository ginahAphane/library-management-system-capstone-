await prisma.user.createMany({ data: [
  { name: 'Librarian', email: 'librarian@test.com', password: 'password123', role: 'LIBRARIAN' },
  { name: 'Patron', email: 'user@test.com', password: 'password123', role: 'PATRON' },
]});