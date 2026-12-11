import { type Child, type PropsWithChildren, useId } from "hono/jsx";

function Layout(props: PropsWithChildren<{ popover: Child }>) {
  const id = useId();

  return (
    <>
      <header>
        <picture>
          <img src="./assets/shared/logo.svg" alt="logo" />
        </picture>
        <hr />
        <nav id={id} popover="auto">
          <button type="button" popovertarget={id} popovertargetaction="hide">
            <picture>
              <img src="./assets/shared/icon-close.svg" alt="close-menu" />
            </picture>
          </button>
          {props.popover}
        </nav>
        <button type="button" popovertarget={id}>
          <picture>
            <img src="./assets/shared/icon-hamburger.svg" alt="open-menu" />
          </picture>
        </button>
      </header>
      <main>{props.children}</main>
    </>
  );
}

export default Layout;
