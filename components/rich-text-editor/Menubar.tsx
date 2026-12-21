import { useEditorState, type Editor } from "@tiptap/react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "../ui/tooltip";
import { Toggle } from "../ui/toggle";
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Heading1,
    Heading2,
    Heading3,
    Italic,
    ListIcon,
    ListOrdered,
    Redo,
    Strikethrough,
    Undo,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface iAppProps {
    editor: Editor | null;
}

export function Menubar({ editor }: iAppProps) {

    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            isBold: editor?.isActive('bold') ?? false,
            isItalic: editor?.isActive('italic') ?? false,
            isStrike: editor?.isActive('strike') ?? false,
            isHeading1: editor?.isActive('heading', { level: 1 }) ?? false,
            isHeading2: editor?.isActive('heading', { level: 2 }) ?? false,
            isHeading3: editor?.isActive('heading', { level: 3 }) ?? false,
            isBulletList: editor?.isActive('bulletList') ?? false,
            isOrderedList: editor?.isActive('orderedList') ?? false,
            isAlignLeft: editor?.isActive({ textAlign: 'left' }) ?? false,
            isAlignCenter: editor?.isActive({ textAlign: 'center' }) ?? false,
            isAlignRight: editor?.isActive({ textAlign: 'right' }) ?? false,
            isAlignJustify: editor?.isActive({ textAlign: 'justify' }) ?? false,
            canUndo: editor?.can().undo() ?? false,
            canRedo: editor?.can().redo() ?? false,
        }),
    }) ?? {
        isBold: false,
        isItalic: false,
        isStrike: false,
        isHeading1: false,
        isHeading2: false,
        isHeading3: false,
        isBulletList: false,
        isOrderedList: false,
        isAlignLeft: false,
        isAlignCenter: false,
        isAlignRight: false,
        isAlignJustify: false,
        canUndo: false,
        canRedo: false,
    };

    if (!editor) {
        return null;
    }

    return (
        <div className="border border-input border-t-0 border-x-0 rounded-t-lg p-2 bg-card flex flex-wrap gap-1 items-center">
            <TooltipProvider>
                {/* Text Formatting */}
                <div className="flex flex-wrap gap-1">
                    {/* Bold */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle bold"
                                    pressed={editorState.isBold}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleBold().run()
                                    }
                                    className={cn(editorState.isBold && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Bold className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Bold</TooltipContent>
                    </Tooltip>

                    {/* Italic */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle italic"
                                    pressed={editorState.isItalic}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleItalic().run()
                                    }
                                    className={cn(editorState.isItalic && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Italic className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Italic</TooltipContent>
                    </Tooltip>

                    {/* Strikethrough */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Strike"
                                    pressed={editorState.isStrike}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleStrike().run()
                                    }
                                    className={cn(editorState.isStrike && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Strikethrough className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Strikethrough</TooltipContent>
                    </Tooltip>

                    {/* Heading 1 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Heading 1"
                                    pressed={editorState.isHeading1}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleHeading({ level: 1 }).run()
                                    }
                                    className={cn(editorState.isHeading1 && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Heading1 className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Heading 1</TooltipContent>
                    </Tooltip>

                    {/* Heading 2 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Heading 2"
                                    pressed={editorState.isHeading2}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                                    }
                                    className={cn(editorState.isHeading2 && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Heading2 className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Heading 2</TooltipContent>
                    </Tooltip>

                    {/* Heading 3 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Heading 3"
                                    pressed={editorState.isHeading3}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleHeading({ level: 3 }).run()
                                    }
                                    className={cn(editorState.isHeading3 && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <Heading3 className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Heading 3</TooltipContent>
                    </Tooltip>

                    {/* Bullet List */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Bullet List"
                                    pressed={editorState.isBulletList}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleBulletList().run()
                                    }
                                    className={cn(editorState.isBulletList && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <ListIcon className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Bullet List</TooltipContent>
                    </Tooltip>

                    {/* Ordered List */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Toggle Ordered List"
                                    pressed={editorState.isOrderedList}
                                    onPressedChange={() =>
                                        editor.chain().focus().toggleOrderedList().run()
                                    }
                                    className={cn(editorState.isOrderedList && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <ListOrdered className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Ordered List</TooltipContent>
                    </Tooltip>
                </div>

                {/* Seperator */}
                <div className="w-px h-6 bg-border mx-2"></div>

                {/* Text Alignment */}
                <div className="flex flex-wrap gap-1">
                    {/* Align Left */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Align Left"
                                    pressed={editorState.isAlignLeft}
                                    onPressedChange={() =>
                                        editor.chain().focus().setTextAlign('left').run()
                                    }
                                    className={cn(editorState.isAlignLeft && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <AlignLeft className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Align Left</TooltipContent>
                    </Tooltip>

                    {/* Align Center */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Align Center"
                                    pressed={editorState.isAlignCenter}
                                    onPressedChange={() =>
                                        editor.chain().focus().setTextAlign('center').run()
                                    }
                                    className={cn(editorState.isAlignCenter && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <AlignCenter className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Align Center</TooltipContent>
                    </Tooltip>

                    {/* Align Right */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Align Right"
                                    pressed={editorState.isAlignRight}
                                    onPressedChange={() =>
                                        editor.chain().focus().setTextAlign('right').run()
                                    }
                                    className={cn(editorState.isAlignRight && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <AlignRight className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Align Right</TooltipContent>
                    </Tooltip>

                    {/* Align Justify */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    aria-label="Align Justify"
                                    pressed={editorState.isAlignJustify}
                                    onPressedChange={() =>
                                        editor.chain().focus().setTextAlign('justify').run()
                                    }
                                    className={cn(editorState.isAlignJustify && "bg-muted text-muted-foreground")}
                                />
                            }
                        >
                            <AlignJustify className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Align Justify</TooltipContent>
                    </Tooltip>
                </div>

                {/* Seperator */}
                <div className="w-px h-6 bg-border mx-2"></div>

                <div className="flex flex-wrap gap-1">
                    {/* Undo */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Button
                                    size="sm"
                                    aria-label="Undo"
                                    variant="ghost"
                                    type="button"
                                    onClick={() =>
                                        editor.chain().focus().undo().run()
                                    }
                                    disabled={!editorState.canUndo}
                                />
                            }
                        >
                            <Undo className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Undo</TooltipContent>
                    </Tooltip>

                    {/* Redo */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Button
                                    size="sm"
                                    aria-label="Redo"
                                    variant="ghost"
                                    type="button"
                                    onClick={() =>
                                        editor.chain().focus().redo().run()
                                    }
                                    disabled={!editorState.canRedo}
                                />
                            }
                        >
                            <Redo className="h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent>Redo</TooltipContent>
                    </Tooltip>
                </div>


            </TooltipProvider>
        </div>
    );
}