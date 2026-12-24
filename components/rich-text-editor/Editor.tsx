/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Menubar } from "./Menubar";
import TextAlign from "@tiptap/extension-text-align";


function parseEditorContent(value: unknown) {
    if (!value) {
        return "<p>Your Description Here</p>";
    }

    if (typeof value !== "string") {
        return value;
    }

    const trimmed = value.trim();
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
        return value;
    }

    try {
        return JSON.parse(trimmed);
    } catch {
        return value;
    }
}


export function RichTextEditor({ field }: { field: any }) {

    const editor = useEditor({
        extensions: [StarterKit, TextAlign.configure({
            types: ["heading", "paragraph"]
        })],
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: "min-h-[300px] p-4",
            }
        },
        onUpdate: ({ editor }) => {
            field.onChange(JSON.stringify(editor.getJSON()));
        },
        content: parseEditorContent(field.value),

    });

    if (!editor) {
        return null;
    }

    return (
        <div className="w-full border border-input rounded-lg overflow-hidden dark:bg-input/30 focus:outline-none prose dark:prose-invert !w-full !max-w-none ">
            <Menubar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}