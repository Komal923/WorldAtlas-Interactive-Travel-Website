import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
  return (
    <div>
      <h1>Error Page</h1>
      <h1>Oops! An error occurred.</h1>
      {error && <p>{error.data}</p>}
      <NavLink to="/"> 
      <button>Go Home</button>
      Go to Home</NavLink>
    </div>
  )
}