

// import { Button, Checkbox, Form, Input } from 'antd';
// import { auth, createUserWithEmailAndPassword } from "../Config/FirebaseConfig";

// const onFinish = (values) => {
//   console.log('success:', values);

//   createUserWithEmailAndPassword(auth, values.email, values.password)

//     .then((userCredential) => {
//       const user = userCredential.user;
//       console.log(user);
//     })

//     .catch((error) => {
//       const errorCode = error.code;
//       const errorMessage = error.message;
//       console.log(errorMessage);
//     });
// };

// const onFinishFailed = (errorInfo) => {
//   console.log('Failed:', errorInfo);
// };

// const Registeruser = () => (
//   <Form
//     style={{ maxWidth: 600 }}
//     initialValues={{ remember: true }}
//     onFinish={onFinish}
//     onFinishFailed={onFinishFailed}
//     autoComplete="off"
//   >
//     <Form.Item
//       label="Username"
//       name="username"
//       rules={[
//         { required: true , message: 'Please input your username!' }
//       ]}
//     >
//       <Input />
//     </Form.Item>

//     <Form.Item
//       label="Email"
//       name="email"
//       rules={[
//         { required: true, message: 'Please input your email!' }
//       ]}
//     >
//       <Input />
//     </Form.Item>

//     <Form.Item
//       label="Password"
//       name="password"
//       rules={[
//         { required: true, message: 'Please input your password!' }
//       ]}
//     >
//       <Input.Password />
//     </Form.Item>

//     <Form.Item name="remember" valuePropName="checked" label={null}>
//       <Checkbox>Remember me</Checkbox>
//     </Form.Item>

//     <Form.Item label={null}>
//       <Button type="primary" htmlType="submit">
//         Submit
//       </Button>
//     </Form.Item>
//   </Form>
// );

// export default Registeruser;





import { Button, Checkbox, Form, Input } from 'antd';
import { auth, createUserWithEmailAndPassword } from "../Config/FirebaseConfig";


const onFinish = (values) => {
  console.log('success:', values);

  createUserWithEmailAndPassword(auth, values.email, values.password)

    .then((userCredential) => {
      const user = userCredential.user;
      console.log("User Registered Successfully", user);
    })

    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorCode, errorMessage);
    });
};

const onFinishFailed = (errorInfo) => {
  console.log('Failed:', errorInfo);
};


const Registeruser = () => (
  <Form
    style={{ maxWidth: 500 }}
    initialValues={{ remember: true }}
    onFinish={onFinish}
    onFinishFailed={onFinishFailed}
    autoComplete="off"
  >

    <Form.Item
      label="Username"
      name="username"
      rules={[
        { required: true, message: 'Please input your username!' }
      ]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      label="Email"
      name="email"
      rules={[
        { required: true, message: 'Please input your email!' }
      ]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      label="Password"
      name="password"
      rules={[
        { required: true, message: 'Please input your password!' }
      ]}
    >
      <Input.Password />
    </Form.Item>

    <Form.Item
      name="remember"
      valuePropName="checked"
      label={null}
    >
      <Checkbox>Remember me</Checkbox>
    </Form.Item>

    <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Register
      </Button>
    </Form.Item>

  </Form>
);

export default Registeruser;
