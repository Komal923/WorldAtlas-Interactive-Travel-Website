import { MdPlace } from "react-icons/md";
import { MdAddIcCall} from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import footerContact from "../Api/Footer-Api.json";
import { NavLink } from "react-router-dom"

const footerIcon = {
  MdPlace: <MdPlace />,
  MdAddIcCall: <MdAddIcCall />,
  TbMailPlus: <TbMailPlus />,
};

export const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footerContact.map((curData, index) => {
          const { icon, title, details } = curData;
          return (
            <div className="footer-contact" key={index}>
              <div className="icon">{footerIcon[icon]}</div>
              <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="copyright-area">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="copyright-text">
              <p>
                Copyright &copy; 2024,All Right Reserved
                <NavLink to="https://www.codewithharry.com/" target="_blank">
                 CoderWithHarry
                </NavLink>
              </p>
            </div>
               <div className="footer-menu">
                <ul>
                  <li>
                    <NavLink to="/">Home</NavLink>
                    </li>
                  <li><NavLink to="https://www.codewithharry.com/">Social</NavLink></li>
                  <li><NavLink to="/contact">Contact</NavLink></li>
                  <li><NavLink to="about">About</NavLink></li>
                </ul>
               </div>
          </div>
        </div>
      </div>
    </footer>
  );
}