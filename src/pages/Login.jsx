// import UserContext from "../Context/UserContext";
// import { useContext } from "react"
// function Login() {
// //     const users = useContext(UserContext)

// //     const user = useContext(UserContext)

// //     console.log(user);
// // console.log("hi")
// // try {
// // console.log("hello")
// // }catch (error){
// //     console.log(error)
// // }
// // console.log("hay")
// const students = [
//     {
//         id : 1,
//         Name : "Kashaf",
//         City : "Karachi",
//     },
//     {
//         id : 2,
//         Name : "Munaza",
//         City : "Islamabad",
//     },
//     {
//         id : 3,
//         Name : "Amina",
//         City : "Lahore"
//     },
//     {
//         id : 4,
//         Name : "Mehak",
//         City : "Karachi", 
//     },
//     {
//         id : 5,
//         Name : "Tayyiba",
//         City : "Haripur"
//     },
// ]
// const result = students.find((elem,index) => {
//     return elem.City === "Karachi"
// })
// console.log(result)
//     return (
//         <div>
//             <h1>Login</h1>
//         </div>
//     )
// }




// import { Button, Checkbox, Form, Input } from 'antd';
// const onFinish = values => {
//   console.log('Success:', values);
// };
// const onFinishFailed = errorInfo => {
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
//       rules={[{ required: true, message: 'Please input your username!' }]}
//     >
//       <Input />
//     </Form.Item>


//      <Form.Item
//       label="Email"
//       name="email"
//       rules={[{ required: true, message: 'Please input your email!' }]}
//     >
//       <Input />
//     </Form.Item>

//     <Form.Item
//       label="Password"
//       name="password"
//       rules={[{ required: true, message: 'Please input your password!' }]}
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




// import { Button, Checkbox, Form, Input } from 'antd';
// import { auth, SignInWithEmailAndPassword } from "../Config/FirebaseConfig";

// const onFinish = (values) => {
//   console.log('success:', values);


//   SignInWithEmailAndPassword(auth, values.email, values.password)

//     .then((userCredential) => {
//       const user = userCredential.user;
//       console.log("userloggedin" ,user);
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

// const Login = () => (
//   <Form
//     style={{ maxWidth: 600 }}
//     initialValues={{ remember: true }}
//     onFinish={onFinish}
//     onFinishFailed={onFinishFailed}
//     autoComplete="off"
//   >
   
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

// export default Login;




// import { Button, Checkbox, Form, Input } from 'antd';
// import { auth, signInWithEmailAndPassword,  onAuthStateChanged  } from "../Config/FirebaseConfig";
// import { getAuth, signOut } from "firebase/auth";
// import { useEffect } from 'react';


// function Login() {
// const onFinish = (values) => {
//   console.log('success:', values);

//   signInWithEmailAndPassword(auth, values.email, values.password)

//     .then((userCredential) => {
//       const user = userCredential.user;
//       console.log("userloggedin", user);
//     })

//     .catch((error) => {
//       const errorCode = error.code;
//       const errorMessage = error.message;
//       console.log(errorCode, errorMessage);
//     });
// };

// const onFinishFailed = (errorInfo) => {
//   console.log('Failed:', errorInfo);
// };

// useEffect(() => {
//   onAuthStateChanged(auth, (user) => {
//   if (user) {
//   console.log("current user..." , user)
//     // ...
//   } else {
//     // User is signed out
//  console.log("user is not found")
//   }
// });

// })

// const auth = getAuth();
// signOut(auth).then(() => {
// console.log("success")
// }).catch((error) => {
//   console.log("error")
// });

// return(
//   <Form
//     style={{ maxWidth: 600 }}
//     initialValues={{ remember: true }}
//     onFinish={onFinish}
//     onFinishFailed={onFinishFailed}
//     autoComplete="off"
//   >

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
//         Login
//       </Button>
//     </Form.Item>

//   </Form>
// );


// }



// export default Login;






// import { Button, Checkbox, Form, Input } from 'antd';
// import {
//   auth,
//   signInWithEmailAndPassword,
//   onAuthStateChanged,
//   signOut
// } from "../Config/FirebaseConfig";

// import { useEffect } from 'react';

// function Login() {

//   // Login Function
//   const onFinish = (values) => {
//     console.log('success:', values);

//     signInWithEmailAndPassword(auth, values.email, values.password)

//       .then((userCredential) => {
//         const user = userCredential.user;
//         console.log("userloggedin", user);
//         console.log("Login successfully");
//       })

//       .catch((error) => {
//         console.log("Login Error:", error.code, error.message);
//       });
//   };


//   // Form Error Function
//   const onFinishFailed = (errorInfo) => {
//     console.log('Failed:', errorInfo);
//   };


//   // Check Current User
//   useEffect(() => {

// onAuthStateChanged(auth, (user) => {

// //       if (user) {
// //         console.log("current user...", user);
// //       } else {
// //         console.log("user is not found");
// //       }

//     });
// } , []);


//     signOut(auth)

//       .then(() => {
//         console.log("Logout successfully" );
//       })

//       .catch((error) => {
//         console.log("Logout Error:", error.message);
//       });




//   return (
//     <Form
//       style={{ maxWidth: 600 }}
//       initialValues={{ remember: true }}
//       onFinish={onFinish}
//       onFinishFailed={onFinishFailed}
//       autoComplete="off"
//     >

//       <Form.Item
//         label="Email"
//         name="email"
//         rules={[
//           { required: true, message: 'Please input your email!' }
//         ]}
//       >
//         <Input />
//       </Form.Item>


//       <Form.Item
//         label="Password"
//         name="password"
//         rules={[
//           { required: true, message: 'Please input your password!' }
//         ]}
//       >
//         <Input.Password />
//       </Form.Item>


//       <Form.Item
//         name="remember"
//         valuePropName="checked"
//         label={null}
//       >
//         <Checkbox>Remember me</Checkbox>
//       </Form.Item>

//      <Form.Item label={null}>
//      <Button type="primary" htmlType="submit">
//        Login
//               </Button>
//     </Form.Item>

//    <Form.Item label={null}>

//         <Button danger onClick={handleLogout}>
//           Logout
//         </Button>

//       </Form.Item>



//     </Form>
//   );

// }

// export default Login;





import { Button, Checkbox, Form, Input } from 'antd';

import {
  auth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  // sendPasswordResetEmail,
  sendEmailVerification
} from "../Config/FirebaseConfig";

import { useEffect, useState } from 'react';

function Login() {

  const [email, setEmail] = useState("");

  // Login Function
  const onFinish = (values) => {

    console.log("Success:", values);

    signInWithEmailAndPassword(auth, values.email, values.password)

      .then((userCredential) => {

        const user = userCredential.user;

        console.log("User Logged In:", user);
        console.log("Login Successfully");

      })

      .catch((error) => {

        console.log("Login Error:", error.code, error.message);

      });

  };


  // Form Error Function
  const onFinishFailed = (errorInfo) => {

    console.log("Failed:", errorInfo);

  };


  // Check Current User
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (user) {

        console.log("Current User:", user);

      } else {

        console.log("User is not found");

      }

    });

  }, []);


  // Logout Function
  const Logout = () => {

    signOut(auth)

      .then(() => {

        console.log("Logout Successfully");

      })

      .catch((error) => {

        console.log("Logout Error:", error.message);

      });

  };


  // Reset Password Function
  const verification = () => {

  if (!email) {

    console.log("Please enter your email first");

      return;

   }

// sendPasswordResetEmail(auth, email)
//   .then(() => {
//     console.log ( "Password reset email sent! ")
  
//   })
//   .catch((error) => {
  
//     console.log("Email Error:", error.message);
//   });


  }
  

const sendemailverify = () => {

sendEmailVerification(auth.currentUser)
  .then(() => {
    // Email verification sent!
console.log("email send")
  });

}

  return (

    <div>

    <Form

      style={{ maxWidth: 600 }}

      initialValues={{ remember: true }}

      onFinish={onFinish}

      onFinishFailed={onFinishFailed}

      autoComplete="off"

    >

      {/* Email Field */}

      <Form.Item

        label="Email"

        name="email"

        rules={[

          {
            required: true,
            message: "Please input your email!"
          },

          {
            type: "email",
            message: "Please enter a valid email!"
          }

        ]}

      >

        <Input

          placeholder="Enter your email"

          value={email}

          onChange={(e) => setEmail(e.target.value)}

        />

      </Form.Item>


      {/* Password Field */}

      <Form.Item

        label="Password"

        name="password"

        rules={[

          {
            required: true,
            message: "Please input your password!"
          }

        ]}

      >

        <Input.Password placeholder="Enter your password" />

      </Form.Item>


      {/* Remember Me */}

      <Form.Item

        name="remember"

        valuePropName="checked"

        label={null}

      >

        <Checkbox>Remember me</Checkbox>

      </Form.Item>


   

      <Form.Item label={null}>

        <Button type="primary" htmlType="submit">

          Login

        </Button>

      </Form.Item>




   <Form.Item label={null}>

        <Button danger onClick={Logout}>

          Logout

        </Button>

      </Form.Item>


   {/*  */}

    </Form>

    <div>
<button onClick={sendemailverify}>send email verification</button>
    </div>
</div>
  );

}


export default Login;
