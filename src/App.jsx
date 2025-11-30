import React from 'react';
import 'antd/dist/reset.css';
import { Layout, Menu, Space, message } from 'antd';
import CardComponent from './components/CardComponent';

const { Header, Content, Footer } = Layout;


const menuItems = [
  {
    key: '1',
    label: 'Головна',
  },
  {
    key: '2',
    label: 'Компоненти',
  },
  {
    key: '3',
    label: 'Налаштування',
  },
];

function App() {
  const handleAction = (cardName) => {
    message.success(`Натиснуто дію для картки: ${cardName}`);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      
      <Header>
        <div className="logo" />
        <Menu 
          theme="dark" 
          mode="horizontal" 
          defaultSelectedKeys={['1']}
          items={menuItems}
        />
      </Header>

      <Content style={{ padding: '0 50px' }}>
        <div 
          className="site-layout-content" 
          style={{ 
            background: '#fff', 
            padding: 24, 
            minHeight: 380,
            marginTop: 20
          }}
        >
          <h1>Приклад React застосунку з Ant Design</h1>
          
          <Space size="large" wrap>
            <CardComponent 
              title="Картка 1" 
              description="Це перший приклад використання компонента Card з Ant Design."
              buttonText="Деталі"
              onButtonClick={() => handleAction("Картка 1")}
            />
            <CardComponent 
              title="Картка 2" 
              description="Демонстрація інтеграції власного компонента з бібліотекою."
              buttonText="Переглянути"
              onButtonClick={() => handleAction("Картка 2")}
            />
          </Space>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Ant Design React Project 2025
      </Footer>
    </Layout>
  );
}

export default App;