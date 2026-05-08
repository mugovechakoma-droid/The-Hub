"use client"

import React, { useState, useRef, useCallback } from "react"
import { 
  FileText, 
  Upload, 
  Download, 
  Search, 
  Folder, 
  File, 
  MoreVertical, 
  Plus,
  Filter,
  Trash2,
  ChevronRight,
  X,
  CheckCircle2
} from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

type FileItem = { name: string; type: string; size: string; date: string; category: string }

const INITIAL_FILES: FileItem[] = [
  { name: "Anatomy_Notes_Unit1.pdf", type: "pdf", size: "2.4 MB", date: "2 days ago", category: "Fundamentals" },
  { name: "Vital_Signs_Reference.docx", type: "docx", size: "1.1 MB", date: "5 days ago", category: "Vital Signs" },
  { name: "Drug_Dosage_Practice.xlsx", type: "xlsx", size: "850 KB", date: "1 week ago", category: "Pharmacology" },
  { name: "Head_to_Toe_Checklist.pdf", type: "pdf", size: "1.8 MB", date: "2 weeks ago", category: "Assessment" },
]

const categories = ["All Files", "Fundamentals", "Vital Signs", "Pharmacology", "Assessment"]

const typeColor: Record<string, string> = {
  pdf: "bg-red-500/10 text-red-500",
  docx: "bg-blue-500/10 text-blue-500",
  xlsx: "bg-green-500/10 text-green-500",
  default: "bg-apple-gray/10 text-apple-gray"
}

export default function FileManagerPage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All Files")
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredFiles = files.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === "All Files" || f.category === activeCategory
    return matchSearch && matchCat
  })

  const handleFiles = (incoming: FileList) => {
    const newFiles: FileItem[] = Array.from(incoming).map(f => ({
      name: f.name,
      type: f.name.split(".").pop() || "unknown",
      size: f.size > 1_000_000 ? `${(f.size / 1_000_000).toFixed(1)} MB` : `${Math.round(f.size / 1000)} KB`,
      date: "Just now",
      category: "Fundamentals"
    }))
    setFiles(prev => [...newFiles, ...prev])
    setUploadSuccess(`${newFiles.length} file${newFiles.length > 1 ? "s" : ""} uploaded`)
    setTimeout(() => setUploadSuccess(null), 3000)
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files)
  }, [])

  const deleteFile = (name: string) => setFiles(prev => prev.filter(f => f.name !== name))

  const downloadFile = (name: string) => {
    const blob = new Blob([`Sample content for ${name}`], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a"); a.href = url; a.download = name; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Resource Library</h1>
          <p className="text-lg text-muted-foreground">Manage and share nursing educational materials.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="rounded-2xl flex gap-2 items-center" onClick={() => fileInputRef.current?.click()}>
            <Plus className="w-4 h-4" /> Upload Files
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={e => e.target.files && handleFiles(e.target.files)}
          />
        </div>
      </div>

      <AnimatePresence>
        {uploadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 bg-apple-green/10 text-apple-green px-6 py-4 rounded-2xl font-bold"
          >
            <CheckCircle2 size={20} /> {uploadSuccess}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-widest px-4">Categories</h3>
          <div className="space-y-1">
            {categories.map((cat) => {
              const count = cat === "All Files" ? files.length : files.filter(f => f.category === cat).length
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                    isActive ? "bg-apple-blue text-white shadow-apple" : "hover:bg-secondary text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Folder size={16} className={isActive ? "text-white" : "text-apple-blue"} />
                    {cat}
                  </div>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-md", isActive ? "bg-white/20" : "bg-secondary")}>{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main area */}
        <div className="md:col-span-3 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search files..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-secondary border-none rounded-2xl py-3 pl-12 pr-6 focus:ring-2 focus:ring-apple-blue outline-none transition-all"
            />
          </div>

          {filteredFiles.length > 0 ? (
            <Card className="apple-card border-none overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-secondary/30 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground tracking-widest">Name</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground tracking-widest hidden md:table-cell">Category</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground tracking-widest hidden md:table-cell">Size</th>
                      <th className="px-6 py-4 text-xs font-bold uppercase text-muted-foreground tracking-widest">Modified</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {filteredFiles.map((file, idx) => (
                      <tr key={idx} className="group hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={cn("p-2 rounded-xl", typeColor[file.type] || typeColor.default)}>
                              <File size={18} />
                            </div>
                            <span className="font-semibold text-sm truncate max-w-[180px]">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-secondary text-muted-foreground">{file.category}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground hidden md:table-cell">{file.size}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{file.date}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => downloadFile(file.name)} className="p-2 rounded-lg hover:bg-secondary text-apple-blue" title="Download">
                              <Download size={16} />
                            </button>
                            <button onClick={() => deleteFile(file.name)} className="p-2 rounded-lg hover:bg-secondary text-destructive" title="Delete">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ) : (
            <div className="text-center py-16 text-muted-foreground">No files found.</div>
          )}

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "flex flex-col items-center justify-center p-16 border-2 border-dashed rounded-3xl cursor-pointer transition-all",
              isDragging ? "border-apple-blue bg-apple-blue/5 scale-[1.01]" : "border-border bg-secondary/10 hover:bg-secondary/20 hover:border-apple-blue/50"
            )}
          >
            <div className={cn("w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-colors", isDragging ? "bg-apple-blue text-white" : "bg-apple-blue/10 text-apple-blue")}>
              <Upload size={28} />
            </div>
            <p className="text-lg font-bold">{isDragging ? "Drop files here" : "Drag & drop files to upload"}</p>
            <p className="text-sm text-muted-foreground mt-1">PDF, DOCX, PPT, Images — up to 50 MB</p>
          </div>
        </div>
      </div>
    </div>
  )
}
