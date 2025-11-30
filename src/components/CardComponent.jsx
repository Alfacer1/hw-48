import React from 'react';
import { Card, Button, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const CardComponent = ({ title, description, buttonText, onButtonClick }) => {
  return (
    <Card 
      title={<Title level={4}>{title}</Title>} 
      style={{ width: 300, margin: '20px' }}
      hoverable
      actions={[
        <Button 
          type="primary" 
          onClick={onButtonClick}
          key="action-button"
        >
          {buttonText}
        </Button>
      ]}
    >
      <Paragraph>{description}</Paragraph>
    </Card>
  );
};

export default CardComponent;