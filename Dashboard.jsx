import React from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

// Sample data
const incomeVsExpenseData = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Feb', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 },
  { name: 'Apr', income: 2780, expense: 3908 },
  { name: 'May', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Dashboard = () => {
  const savingsGoal = 5000;
  const currentSavings = 3500;
  const savingsProgress = (currentSavings / savingsGoal) * 100;

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      <Row className="g-4">
        {/* Balance Overview Card */}
        <Col md={4}>
          <motion.div variants={cardVariants}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>Balance Overview</Card.Title>
                <h3 className="fw-bold text-success">$12,450.00</h3>
                <p className="mb-1">Total Income: $25,000</p>
                <p className="mb-0">Total Expenses: $12,550</p>
              </Card.Body>
            </Card>
          </motion.div>
        </Col>

        {/* Savings Goal Card */}
        <Col md={8}>
          <motion.div variants={cardVariants}>
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>Monthly Savings Progress</Card.Title>
                <ProgressBar
                  now={savingsProgress}
                  label={`${savingsProgress.toFixed(2)}%`}
                  variant="success"
                  animated
                  className="mt-3"
                  style={{ height: '25px' }}
                />
                <div className="d-flex justify-content-between mt-2">
                  <span>${currentSavings.toLocaleString()}</span>
                  <span>Goal: ${savingsGoal.toLocaleString()}</span>
                </div>
              </Card.Body>
            </Card>
          </motion.div>
        </Col>

        {/* Income vs Expense Chart */}
        <Col md={12}>
          <motion.div variants={cardVariants}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Income vs. Expense</Card.Title>
                <div style={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <BarChart data={incomeVsExpenseData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="income" fill="#28a745" />
                      <Bar dataKey="expense" fill="#dc3545" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card.Body>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Dashboard;