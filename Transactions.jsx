import React, { useState, useMemo } from 'react';
import { Table, Form, InputGroup, Card, Badge } from 'react-bootstrap';
import { BsSearch } from 'react-icons/bs';

const sampleTransactions = [
  { id: 1, date: '2025-09-18', description: 'Salary', amount: 5000, type: 'Income' },
  { id: 2, date: '2025-09-17', description: 'Groceries', amount: -150, type: 'Expense' },
  { id: 3, date: '2025-09-16', description: 'Freelance Project', amount: 800, type: 'Income' },
  { id: 4, date: '2025-09-15', description: 'Rent', amount: -1200, type: 'Expense' },
  { id: 5, date: '2025-09-14', description: 'Internet Bill', amount: -60, type: 'Expense' },
];

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredTransactions = useMemo(() => {
    return sampleTransactions.filter((t) => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterType === 'All' || t.type === filterType;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterType]);

  return (
    <Card className="shadow-sm">
      <Card.Header>
        <Card.Title>Recent Transactions</Card.Title>
      </Card.Header>
      <Card.Body>
        <div className="d-flex justify-content-between mb-3">
          <InputGroup style={{ maxWidth: '300px' }}>
            <InputGroup.Text><BsSearch /></InputGroup.Text>
            <Form.Control
              placeholder="Search by description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          <Form.Select
            style={{ maxWidth: '200px' }}
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </Form.Select>
        </div>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.description}</td>
                <td>
                  <Badge bg={t.type === 'Income' ? 'success' : 'danger'}>
                    {t.type}
                  </Badge>
                </td>
                <td className={t.amount > 0 ? 'text-success' : 'text-danger'}>
                  ${t.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default Transactions;