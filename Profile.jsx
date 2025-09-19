import React, { useState } from 'react';
import { Card, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import { BsPersonCircle } from 'react-icons/bs';

const Profile = () => {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState({
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    joinDate: '2024-01-15',
  });

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  
  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedUser = Object.fromEntries(formData.entries());
    setUser(prevUser => ({...prevUser, ...updatedUser}));
    handleClose();
  };

  return (
    <>
      <Row className="justify-content-center">
        <Col lg={8} md={10}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <BsPersonCircle size={80} className="mb-3" />
              <Card.Title>{user.name}</Card.Title>
              <Card.Text>{user.email}</Card.Text>
              <p className="text-muted">Member since: {user.joinDate}</p>
              <Button variant="primary" onClick={handleShow}>Edit Profile</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Edit Profile Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSave}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" name="name" defaultValue={user.name} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" name="email" defaultValue={user.email} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Close</Button>
            <Button variant="primary" type="submit">Save Changes</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default Profile;