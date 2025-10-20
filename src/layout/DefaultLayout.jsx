import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function DefaultLayout() {
  const homePageMenu = [
    {
      label: "dashboard",
      path: "/",
    },
    { label: "settings", path: "/settings" },
  ];

  const location = useLocation();
  const [sidebarItems, setSidebarItems] = useState(homePageMenu);

  useEffect(() => {
    console.log("use effect started");
    if (location.pathname.startsWith("/namespace")) {
      // Create proper objects for namespace items
      const namespaceItems = [
        { label: "files", path: `${location.pathname}/files` },
        { label: "events", path: `${location.pathname}/events` },
        { label: "vault", path: `${location.pathname}/vault` },
      ];
      setSidebarItems([...homePageMenu, ...namespaceItems]);
    } else {
      setSidebarItems([...homePageMenu]);
    }
    console.log(sidebarItems);
  }, [location.pathname]);

  return (
    <>
      <div className="flex ">
        <div className="flex flex-col w-40 bg-black h-screen text-white text-center p-2">
          {sidebarItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="hover:bg-gray-700 rounded-md p-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="p-3">
          <Outlet />
        </div>
      </div>
    </>
  );
}
