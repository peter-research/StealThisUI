"use client"

import React, { useState, createContext, useContext, useCallback } from "react"
import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type TreeNode = {
  id: string
  name: string
  children?: TreeNode[]
}

type TreeContextType = {
  expanded: Set<string>
  selected: string | null
  toggle: (id: string) => void
  select: (id: string) => void
}

const TreeContext = createContext<TreeContextType | null>(null)

function useTree() {
  const ctx = useContext(TreeContext)
  if (!ctx) throw new Error("useTree must be used within FileTree")
  return ctx
}

export function FileTree({
  data,
  className,
  defaultExpanded = [],
}: {
  data: TreeNode[]
  className?: string
  defaultExpanded?: string[]
}) {
  const [expanded, setExpanded] = useState(new Set(defaultExpanded))
  const [selected, setSelected] = useState<string | null>(null)

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const select = useCallback((id: string) => setSelected(id), [])

  return (
    <TreeContext.Provider value={{ expanded, selected, toggle, select }}>
      <div className={cn("font-mono text-sm", className)}>
        {data.map((node) => (
          <TreeItem key={node.id} node={node} level={0} />
        ))}
      </div>
    </TreeContext.Provider>
  )
}

function TreeItem({ node, level }: { node: TreeNode; level: number }) {
  const { expanded, selected, toggle, select } = useTree()
  const isFolder = !!node.children
  const isOpen = expanded.has(node.id)
  const isSelected = selected === node.id

  return (
    <div>
      <button
        type="button"
        className={cn(
          "flex w-full items-center gap-1 rounded px-1 py-0.5 text-left hover:bg-muted",
          isSelected && "bg-muted"
        )}
        style={{ paddingLeft: `${level * 12 + 4}px` }}
        onClick={() => {
          select(node.id)
          if (isFolder) toggle(node.id)
        }}
      >
        {isFolder ? (
          isOpen ? <FolderOpenIcon className="size-4 shrink-0" /> : <FolderIcon className="size-4 shrink-0" />
        ) : (
          <FileIcon className="size-4 shrink-0" />
        )}
        <span>{node.name}</span>
      </button>
      {isFolder && isOpen && node.children && (
        <div>
          {node.children.map((child) => (
            <TreeItem key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}
