import React, { useState } from 'react';
import { Card, Form, Button, InputGroup, ListGroup, Row, Col, Badge } from 'react-bootstrap';

const Budget = () => {
  const [budgets, setBudgets] = useState([
    { category: 'Rent', amount: 1200 },
    { category: 'Groceries', amount: 400 },
    { category: 'Utilities', amount: 150 },
  ]);
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  const handleAddBudget = (e) => {
    e.preventDefault();
    if (!category || !amount) return;
    setBudgets([...budgets, { category, amount: parseFloat(amount) }]);
    setCategory('');
    setAmount('');
  };

  const totalBudget = budgets.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Row className="g-4">
      <Col md={5}>
        <Card className="shadow-sm">
          <Card.Header>
            <Card.Title>Add Budget Item</Card.Title>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleAddBudget}>
              <Form.Group className="mb-3">
                <Form.Label>Category</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="e.g., Groceries"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Amount</Form.Label>
                <InputGroup>
                  <InputGroup.Text>$</InputGroup.Text>
                  <Form.Control
                    type="number"
                    placeholder="e.g., 500"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </InputGroup>
              </Form.Group>
              <Button variant="primary" type="submit">Add to Budget</Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
      <Col md={7}>
        <Card className="shadow-sm">
          <Card.Header>
            <Card.Title>Budget Summary</Card.Title>
          </Card.Header>
          <ListGroup variant="flush">
            {budgets.map((item, index) => (
              <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                {item.category}
                <Badge bg="primary" pill>${item.amount.toLocaleString()}</Badge>
              </ListGroup.Item>
            ))}
            <ListGroup.Item className="d-flex justify-content-between align-items-center fw-bold">
              Total Budget
              <span>${totalBudget.toLocaleString()}</span>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default Budget;