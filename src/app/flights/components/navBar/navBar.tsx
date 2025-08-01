import style from "./navBar.module.scss";
import { meridianLogo } from "../../handlers/logo";

/**
 * The NavBar component renders the navigation bar of the application.
 * It includes the Meridian logo and a title.
 * The styling for the component is applied using CSS modules.
 */

export default function NavBar() {
  return (
    <header className={style.navbar}>
      <div className={style.logoContainer}>
        {meridianLogo("30", "30", "rgb(39, 37, 12)")}

        <p>Meridian</p>
      </div>
    </header>
  );
}
