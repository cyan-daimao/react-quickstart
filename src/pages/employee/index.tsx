import React from 'react';
import {LaptopOutlined, UserOutlined} from '@ant-design/icons';
import type {MenuProps} from 'antd';
import {Layout, Menu, theme} from 'antd';
import {Outlet} from "react-router-dom";

const {Sider} = Layout;


const items: MenuProps['items'] = [
    {
        label: <a href={'/dataman/meta'}>元数据</a>,
        key: '1',
        icon: <LaptopOutlined/>,
    },
    {
        label: '数据工厂',
        key: '2',
        icon: <UserOutlined/>,
        children: [
            {
                label: '数据同步',
                key: '3',
            }
        ]
    }
]

const App: React.FC = () => {
    const {
        token: {colorBgContainer, borderRadiusLG},
    } = theme.useToken();

    return (
        <div style={{ width: '100%', height: '100%' }}>
            {/* 外层Layout作为整体容器 */}
            <Layout
                style={{
                    background: colorBgContainer,
                    borderRadius: borderRadiusLG,
                    width: '100%',
                    height: '100%'
                }}
            >
                <Sider style={{ background: colorBgContainer }}>
                    <Menu
                        mode="inline"
                        defaultSelectedKeys={['1']}
                        defaultOpenKeys={['sub1']}
                        style={{ height: '100%' }}
                        items={items}
                    />
                </Sider>
                <Layout.Content style={{ padding: 16 }}>
                    <Outlet />
                </Layout.Content>
            </Layout>
        </div>
    );
};

export default App;