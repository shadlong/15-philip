'use client';

import React from 'react';
import { Layout, Menu } from 'antd';

const { Header, Sider, Content, Footer } = Layout;

const items = [
  {
    key: 'home',
    label: 'Home',
  },
  {
    key: 'about',
    label: 'About',
  },
  {
    key: 'contact',
    label: 'Contact',
  },
];

const IndexPage = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: '20px' }}>
        My Ant Design Layout
      </Header>
      <Layout>
        <Sider
          width={200}
          style={{
            background: '#fff',
            paddingTop: '16px',
          }}
        >
          <Menu
            mode="inline"
            defaultSelectedKeys={['home']}
            style={{ height: '100%', borderRight: 0 }}
            items={items}
          />
        </Sider>
        <Layout style={{ padding: '24px' }}>
          <Content
            style={{
              background: '#fff',
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
          >
            Content goes here.
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Ant Design Layout ©2024 Created by User
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default IndexPage;
