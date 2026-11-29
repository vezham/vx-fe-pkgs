// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {createCookieStorage} from "@vezham/react-pro-v3";
import {Resizable} from "@vezham/react-pro-v3/resizable";

const storage = createCookieStorage();

export const ResizableLayout = ({layout}: {layout?: Record<string, number>}) => (
  <Resizable autoSaveId="app:panels" storage={storage}>
    <Resizable.Panel defaultSize={layout?.sidebar ?? 30} id="sidebar" minSize={20}>
      Sidebar
    </Resizable.Panel>
    <Resizable.Handle />
    <Resizable.Panel defaultSize={layout?.main ?? 70} id="main">
      Main
    </Resizable.Panel>
  </Resizable>
);
