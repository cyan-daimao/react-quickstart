import React, {useEffect, useState} from 'react';
import type {TableProps} from 'antd';
import {Flex, Form, Input, Select, Space, Table, Tag} from 'antd';
import {listEmployees} from "../../../api/employeeApi.ts";

interface DataType {
    key: string;
    name: string;
    age: number;
    address: string;
    tags: string[];
}

const columns: TableProps<DataType>['columns'] = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <a>{text}</a>,
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
    },
    {
        title: 'Tags',
        key: 'tags',
        dataIndex: 'tags',
        render: (_, {tags}) => (
            <Flex gap="small" align="center" wrap>
                {tags.map((tag) => {
                    let color = tag.length > 5 ? 'geekblue' : 'green';
                    if (tag === 'loser') {
                        color = 'volcano';
                    }
                    return (
                        <Tag color={color} key={tag}>
                            {tag.toUpperCase()}
                        </Tag>
                    );
                })}
            </Flex>
        ),
    },
    {
        title: 'Action',
        key: 'action',
        render: (_, record) => (
            <Space size="middle">
                <a>Invite {record.name}</a>
                <a>Delete</a>
            </Space>
        ),
    },
];

const data: DataType[] = [
    {
        key: '1',
        name: 'John Brown',
        age: 32,
        address: 'New York No. 1 Lake Park',
        tags: ['nice', 'developer'],
    },
    {
        key: '2',
        name: 'Jim Green',
        age: 42,
        address: 'London No. 1 Lake Park',
        tags: ['loser'],
    },
    {
        key: '3',
        name: 'Joe Black',
        age: 32,
        address: 'Sydney No. 1 Lake Park',
        tags: ['cool', 'teacher'],
    },
];

const App: React.FC = () => {
    const [form] = Form.useForm();
    const [employees, setEmployees] = useState([]);

    //组件挂载时调用
    useEffect(()=>{
        //查询员工列表
        listEmployees().then(res => {
            console.log(123,res)
        })
    })


    return (
        <div style={{width: '100%'}}>
            <Form.Item label="库">
                <Space>
                    <Select
                        placeholder="请选择库"
                        options={[
                            {label: 'dim', value: 'DIM'},
                            {label: 'ods', value: 'ODS'},
                            {label: 'dwd', value: 'DWD'},
                            {label: 'dws', value: 'DWS'},
                            {label: 'ads', value: 'ADS'},
                        ]}
                    />
                    <Input style={{width: '200'}} placeholder="请输入表名"/>
                </Space>
            </Form.Item>
            <Table<DataType> columns={columns} dataSource={data}/>
        </div>
    );
}

export default App;