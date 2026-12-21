/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Menubar } from "./Menubar";
import TextAlign from "@tiptap/extension-text-align";

export function RichTextEditor({field}: {field: any}) {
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
        content: field.value ? JSON.parse(field.value) : "<p>Hello World!</p>",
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