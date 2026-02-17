enum Tabs {
  Home = "home",
  WaterInfo = "waterinfo",
  GuideServices = "guideservices",
  News = "news",
}

export default function Tabstrip() {
  return (
    <>
      <div className="nav-row">
        <Logo />
        <TabNav />
      </div>
    </>
  );
}

function Logo() {
  return (
    <div className="logo-lockup">
      <div className="logo-circle">
        <img src="/assets/logo.png" alt="Superior Fly Fishing Logo" />
      </div>4
    </div>
  );
}

function TabNav() {
return (
        <nav className="main-nav">
          {Object.values(Tabs).map((tab) => (
            <a href={tab} key={tab}>
              {getLabelForTab(tab)}
            </a>
          ))}
        </nav>
);
}

function getLabelForTab(tab: Tabs): string {
  switch (tab) {
    case Tabs.Home:
      return "Home";
    case Tabs.WaterInfo:
      return "Water Info";
    case Tabs.GuideServices:
      return "Guide Services";
    case Tabs.News:
      return "News";
    }
}
