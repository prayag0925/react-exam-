function PrivateRoute({children}){

  const isAuth = true;

  return isAuth ? children : null;
}

export default PrivateRoute;