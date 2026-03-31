import { useState } from "react";
import AnchoredPathLabel from "./AnchoredPathLabel";

function toBaseName(name) {
  return name.replace(/\.[^.]+$/, "");
}

function toPascalCase(value) {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
}

function makeTsxContent(name) {
  const componentName = toPascalCase(toBaseName(name));

  return [
    "type ViewProps = {",
    "  title: string;",
    "  subtitle?: string;",
    "};",
    "",
    `export function ${componentName}(`,
    "  props: ViewProps,",
    ") {",
    "  const label = props.title.trim();",
    "  const ready = label.length > 0;",
    "",
    "  if (!ready) return null;",
    "",
    "  return <section>{label}</section>;",
    "}",
  ];
}

function makeHookContent(name) {
  const hookName = toPascalCase(toBaseName(name));

  return [
    "type HookState = {",
    "  ready: boolean;",
    "  value: string;",
    "};",
    "",
    `export function ${hookName}() {`,
    '  const value = "demo";',
    "  const state: HookState = {",
    "    ready: true,",
    "    value,",
    "  };",
    "",
    "  return state;",
    "}",
  ];
}

function makeUtilityContent(name) {
  const utilityName = `create${toPascalCase(toBaseName(name))}`;

  return [
    "type Item = {",
    "  id: string;",
    "  label: string;",
    "};",
    "",
    `export function ${utilityName}() {`,
    "  const items: Item[] = [",
    '    { id: "1", label: "demo" },',
    '    { id: "2", label: "sample" },',
    "  ];",
    "",
    "  return items;",
    "}",
  ];
}

function makeDummyContent(name) {
  if (name.endsWith(".tsx")) {
    return makeTsxContent(name);
  }

  if (name.startsWith("use")) {
    return makeHookContent(name);
  }

  return makeUtilityContent(name);
}

const fileTree = [
  {
    type: "folder",
    name: "apps",
    children: [
      {
        type: "folder",
        name: "web-core",
        children: [
          {
            type: "folder",
            name: "src",
            children: [
              {
                type: "folder",
                name: "features",
                children: [
                  {
                    type: "folder",
                    name: "generative-ai",
                    children: [
                      {
                        type: "folder",
                        name: "image",
                        children: [
                          {
                            type: "folder",
                            name: "components",
                            children: [
                              {
                                type: "folder",
                                name: "studio",
                                children: [
                                  {
                                    type: "folder",
                                    name: "components",
                                    children: [
                                      {
                                        type: "folder",
                                        name: "studios-list",
                                        children: [
                                          {
                                            type: "folder",
                                            name: "components",
                                            children: [
                                              {
                                                type: "file",
                                                name: "StudioTabContent.tsx",
                                                content: makeDummyContent("StudioTabContent.tsx"),
                                              },
                                              {
                                                type: "file",
                                                name: "StudioListFilters.tsx",
                                                content: makeDummyContent("StudioListFilters.tsx"),
                                              },
                                              {
                                                type: "file",
                                                name: "StudioSortingMenu.tsx",
                                                content: makeDummyContent("StudioSortingMenu.tsx"),
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                      {
                                        type: "folder",
                                        name: "shell",
                                        children: [
                                          {
                                            type: "file",
                                            name: "StudioLayout.tsx",
                                            content: makeDummyContent("StudioLayout.tsx"),
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                              {
                                type: "folder",
                                name: "toolbar",
                                children: [
                                  {
                                    type: "file",
                                    name: "ToolbarActions.tsx",
                                    content: makeDummyContent("ToolbarActions.tsx"),
                                  },
                                  {
                                    type: "file",
                                    name: "ToolbarSearch.tsx",
                                    content: makeDummyContent("ToolbarSearch.tsx"),
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            type: "folder",
                            name: "hooks",
                            children: [
                              {
                                type: "file",
                                name: "useStudioSelection.ts",
                                content: makeDummyContent("useStudioSelection.ts"),
                              },
                              {
                                type: "file",
                                name: "useRecentStudios.ts",
                                content: makeDummyContent("useRecentStudios.ts"),
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "folder",
        name: "marketing-site",
        children: [
          {
            type: "folder",
            name: "src",
            children: [
              {
                type: "folder",
                name: "pages",
                children: [
                  {
                    type: "file",
                    name: "HomePage.tsx",
                    content: makeDummyContent("HomePage.tsx"),
                  },
                  {
                    type: "file",
                    name: "PricingPage.tsx",
                    content: makeDummyContent("PricingPage.tsx"),
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    type: "folder",
    name: "packages",
    children: [
      {
        type: "folder",
        name: "shared-ui",
        children: [
          {
            type: "folder",
            name: "src",
            children: [
              {
                type: "folder",
                name: "components",
                children: [
                  {
                    type: "file",
                    name: "Breadcrumbs.tsx",
                    content: makeDummyContent("Breadcrumbs.tsx"),
                  },
                  {
                    type: "file",
                    name: "ResizablePanel.tsx",
                    content: makeDummyContent("ResizablePanel.tsx"),
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

function collectFiles(nodes, parentPath = "") {
  return nodes.flatMap((node) => {
    const currentPath = parentPath ? `${parentPath}/${node.name}` : node.name;

    if (node.type === "file") {
      return [
        {
          path: currentPath,
          name: node.name,
          content: node.content,
        },
      ];
    }

    return collectFiles(node.children, currentPath);
  });
}

function collectFolders(nodes, parentPath = "") {
  return nodes.flatMap((node) => {
    if (node.type !== "folder") {
      return [];
    }

    const currentPath = parentPath ? `${parentPath}/${node.name}` : node.name;
    return [currentPath, ...collectFolders(node.children, currentPath)];
  });
}

const allFiles = collectFiles(fileTree);
const defaultFile = allFiles[0];
const defaultOpenPaths = allFiles.slice(0, 3).map((file) => file.path);
const defaultOpenFolders = collectFolders(fileTree);
const fileByPath = new Map(allFiles.map((file) => [file.path, file]));

function TreeNode({ node, parentPath, level, openFolders, onToggle, onSelect, selectedPath }) {
  const currentPath = parentPath ? `${parentPath}/${node.name}` : node.name;
  const isFolder = node.type === "folder";
  const isOpen = isFolder ? openFolders.has(currentPath) : false;
  const isSelected = !isFolder && selectedPath === currentPath;

  return (
    <div>
      <button
        className={`tree-row ${isFolder ? "folder" : "file"} ${isSelected ? "selected" : ""}`}
        onClick={() => (isFolder ? onToggle(currentPath) : onSelect(currentPath))}
        style={{ paddingLeft: `${12 + level * 18}px` }}
        type="button"
      >
        <span className="tree-caret">{isFolder ? (isOpen ? "v" : ">") : ""}</span>
        <span className="tree-kind">{isFolder ? "dir" : "file"}</span>
        <span className="tree-label">{node.name}</span>
      </button>

      {isFolder && isOpen ? (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={`${currentPath}/${child.name}`}
              level={level + 1}
              node={child}
              onSelect={onSelect}
              onToggle={onToggle}
              openFolders={openFolders}
              parentPath={currentPath}
              selectedPath={selectedPath}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function App() {
  const [activePath, setActivePath] = useState(defaultFile.path);
  const [leftWidth, setLeftWidth] = useState(340);
  const [openFolders, setOpenFolders] = useState(() => new Set(defaultOpenFolders));
  const [openPaths, setOpenPaths] = useState(defaultOpenPaths);
  const [collapsedPaths, setCollapsedPaths] = useState(() => new Set());

  const handleToggle = (path) => {
    setOpenFolders((previous) => {
      const next = new Set(previous);

      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }

      return next;
    });
  };

  const handleSelectFile = (path) => {
    setActivePath(path);
    setOpenPaths((previous) => (previous.includes(path) ? previous : [...previous, path]));
    setCollapsedPaths((previous) => {
      if (!previous.has(path)) {
        return previous;
      }

      const next = new Set(previous);
      next.delete(path);
      return next;
    });
  };

  const handleTogglePanel = (path) => {
    setActivePath(path);
    setCollapsedPaths((previous) => {
      const next = new Set(previous);

      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }

      return next;
    });
  };

  const handleResizeStart = (event) => {
    event.preventDefault();

    const startX = event.clientX;
    const startWidth = leftWidth;

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const handlePointerMove = (moveEvent) => {
      const nextWidth = Math.min(560, Math.max(220, startWidth + moveEvent.clientX - startX));
      setLeftWidth(nextWidth);
    };

    const stopResize = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopResize);
      window.removeEventListener("pointercancel", stopResize);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopResize);
    window.addEventListener("pointercancel", stopResize);
  };

  const openFiles = openPaths
    .map((path) => fileByPath.get(path))
    .filter(Boolean);

  return (
    <div className="app-shell">
      <aside className="sidebar" style={{ width: leftWidth }}>
        <div className="sidebar-header">
          <p className="eyebrow">Dummy file tree</p>
          <h1>Project Explorer</h1>
          <p className="sidebar-copy">Resize this panel and select files to watch the path ellipsis react on the right.</p>
        </div>

        <div className="tree-panel">
          {fileTree.map((node) => (
            <TreeNode
              key={node.name}
              level={0}
              node={node}
              onSelect={handleSelectFile}
              onToggle={handleToggle}
              openFolders={openFolders}
              parentPath=""
              selectedPath={activePath}
            />
          ))}
        </div>
      </aside>

      <div
        aria-label="Resize sidebar"
        className="splitter"
        onPointerDown={handleResizeStart}
        role="separator"
      />

      <main className="content">
        <header className="content-header">
          <p className="eyebrow">Diff-Style Stack</p>
          <p className="content-copy">Select files from the tree to add them to the right column. Each file can collapse like an accordion panel.</p>
        </header>

        <section className="editor diff-list">
          {openFiles.length > 0 ? (
            openFiles.map((file, index) => {
              const isActive = activePath === file.path;
              const isCollapsed = collapsedPaths.has(file.path);

              return (
                <article
                  className={`diff-file ${isActive ? "active" : ""} ${isCollapsed ? "collapsed" : ""}`}
                  key={file.path}
                >
                  <div className="diff-file-header">
                    <button className="diff-file-main" onClick={() => handleTogglePanel(file.path)} type="button">
                      <span className="diff-file-caret">{isCollapsed ? ">" : "v"}</span>
                      <span className="diff-file-order">#{index + 1}</span>
                      <AnchoredPathLabel className="path-pill-compact" path={file.path} />
                    </button>
                  </div>

                  {!isCollapsed ? (
                    <div className="diff-file-body">
                      <div className="editor-meta">
                        <strong>{file.name}</strong>
                      </div>

                      <div className="editor-copy">
                        {file.content.map((line, lineIndex) => (
                          <p className="editor-line" key={`${file.path}-${lineIndex}`}>
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })
          ) : (
            <article className="empty-state">
              <p className="eyebrow">No Open Files</p>
              <p>Select a file from the tree to add it to the diff stack.</p>
            </article>
          )}
        </section>
      </main>
    </div>
  );
}
