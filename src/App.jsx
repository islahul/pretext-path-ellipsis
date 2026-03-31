import { useState } from "react";
import AnchoredPathLabel from "./AnchoredPathLabel";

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
                                                content: [
                                                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer tincidunt mauris vitae augue varius, non vehicula nibh tristique.",
                                                  "Suspendisse pharetra ligula ut justo tempus, sed tempus turpis commodo. Morbi sed arcu viverra, faucibus ex at, mattis lorem.",
                                                  "Quisque rutrum dui sit amet arcu tincidunt, vel tincidunt risus commodo. Nam posuere, enim vitae iaculis posuere, ante lectus hendrerit nisl, a faucibus sapien lectus a erat.",
                                                ],
                                              },
                                              {
                                                type: "file",
                                                name: "StudioListFilters.tsx",
                                                content: [
                                                  "Praesent vitae nisl ut tellus posuere volutpat. Curabitur luctus, velit ac dapibus pretium, nibh augue varius massa, vitae dignissim orci arcu et est.",
                                                  "Donec aliquet, ipsum vitae ultricies aliquet, nibh est fermentum lectus, vel aliquam urna ligula in odio.",
                                                ],
                                              },
                                              {
                                                type: "file",
                                                name: "StudioSortingMenu.tsx",
                                                content: [
                                                  "Sed nec lectus non nisl consequat mattis. Aenean et consequat nibh, sit amet interdum sem.",
                                                  "Integer feugiat lacus at ex tristique, vel facilisis mauris vestibulum.",
                                                ],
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
                                            content: [
                                              "Ut in sem vel urna condimentum laoreet. Duis at congue est, in convallis lacus.",
                                              "Aliquam eget odio eu justo pretium aliquet sed non turpis.",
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
                                name: "toolbar",
                                children: [
                                  {
                                    type: "file",
                                    name: "ToolbarActions.tsx",
                                    content: [
                                      "Nullam viverra pulvinar dui, et faucibus quam pretium eget. Vestibulum eu vulputate velit.",
                                      "Etiam eget leo eu magna faucibus malesuada sed sed augue.",
                                    ],
                                  },
                                  {
                                    type: "file",
                                    name: "ToolbarSearch.tsx",
                                    content: [
                                      "Maecenas at gravida sapien. Phasellus pulvinar nunc vel dolor ullamcorper, non aliquet felis efficitur.",
                                      "Morbi id arcu nec velit placerat pellentesque sit amet at libero.",
                                    ],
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
                                content: [
                                  "Donec sed justo nec turpis sodales interdum. Cras commodo nisi et malesuada hendrerit.",
                                  "Vestibulum eu erat et metus pulvinar aliquet vel quis magna.",
                                ],
                              },
                              {
                                type: "file",
                                name: "useRecentStudios.ts",
                                content: [
                                  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
                                  "Suspendisse congue velit in est condimentum, sed pellentesque risus blandit.",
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
                    content: [
                      "Vivamus sed massa at odio posuere volutpat vel in ipsum. Nulla ac odio ut ex sodales faucibus.",
                      "Curabitur sit amet dui in justo gravida ultricies.",
                    ],
                  },
                  {
                    type: "file",
                    name: "PricingPage.tsx",
                    content: [
                      "Fusce sollicitudin augue at libero luctus, vitae facilisis sem posuere.",
                      "Nam imperdiet justo eu orci blandit, sed cursus libero posuere.",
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
                    content: [
                      "Etiam sed massa suscipit, vestibulum nisl in, malesuada lacus. Ut sed nibh non nulla maximus rutrum.",
                      "Aenean at justo nec est semper tristique.",
                    ],
                  },
                  {
                    type: "file",
                    name: "ResizablePanel.tsx",
                    content: [
                      "Morbi rutrum orci sit amet ante aliquet tincidunt. Sed efficitur velit in pulvinar faucibus.",
                      "Donec cursus nibh quis sapien interdum, at cursus lacus feugiat.",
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

  const handleCloseFile = (path) => {
    const nextPaths = openPaths.filter((openPath) => openPath !== path);

    setOpenPaths(nextPaths);
    setCollapsedPaths((previous) => {
      const next = new Set(previous);
      next.delete(path);
      return next;
    });

    if (activePath === path) {
      setActivePath(nextPaths[0] ?? null);
    }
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

                    <button
                      aria-label={`Close ${file.name}`}
                      className="diff-file-close"
                      onClick={() => handleCloseFile(file.path)}
                      type="button"
                    >
                      x
                    </button>
                  </div>

                  {!isCollapsed ? (
                    <div className="diff-file-body">
                      <div className="editor-meta">
                        <span>Open file</span>
                        <strong>{file.name}</strong>
                      </div>

                      <div className="editor-copy">
                        {file.content.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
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
