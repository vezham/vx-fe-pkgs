// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import type {UseKanbanReturn} from "@vezham/react-pro-v3";
import type {FormEvent} from "react";

import {ArrowRight, Comment, Ellipsis, Paperclip, Plus, TrashBin} from "@gravity-ui/icons";
import {
  Avatar,
  Button,
  Chip,
  Dropdown,
  Header,
  Input,
  Label,
  Modal,
  ProgressBar,
  Separator,
  TextArea,
  TextField,
} from "@vezham/react-v3";
import {createContext, useContext, useRef, useState} from "react";
import {Text} from "react-aria-components/Text";

import {Kanban, useKanbanCardPlaceholder, useKanbanColumn} from "@vezham/react-pro-v3";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  image?: string;
  tags?: Array<{label: string; color: "accent" | "danger" | "default" | "success" | "warning"}>;
  progress?: number;
  assignees?: Array<{name: string; avatar: string}>;
  comments?: number;
  attachments?: number;
}

const defaultAvatars = {
  anna: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg",
  dave: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg",
  lena: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg",
  mike: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/white.jpg",
  nina: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/black.jpg",
  omar: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg",
};

export const tickets: Ticket[] = [
  {
    assignees: [
      {avatar: defaultAvatars.anna, name: "Anna"},
      {avatar: defaultAvatars.mike, name: "Mike"},
    ],
    attachments: 3,
    comments: 8,
    description: "Integrate Third-Party API Services",
    id: "1",
    image: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg",
    progress: 0,
    status: "Open",
    tags: [
      {color: "success", label: "Low Priority"},
      {color: "warning", label: "In Progress"},
    ],
    title: "Develop API for User Profiles",
  },
  {
    assignees: [{avatar: defaultAvatars.lena, name: "Lena"}],
    comments: 3,
    description: "Redesign the login flow for better conversion",
    id: "2",
    status: "Open",
    tags: [{color: "danger", label: "High Priority"}],
    title: "Login Page Redesign",
  },
  {
    assignees: [
      {avatar: defaultAvatars.dave, name: "Dave"},
      {avatar: defaultAvatars.nina, name: "Nina"},
    ],
    attachments: 2,
    comments: 12,
    description: "Create reusable component library for the design system",
    id: "3",
    image: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/oranges.jpeg",
    progress: 45,
    status: "In Progress",
    tags: [
      {color: "accent", label: "Design"},
      {color: "warning", label: "In Progress"},
    ],
    title: "Component Library Setup",
  },
  {
    assignees: [{avatar: defaultAvatars.omar, name: "Omar"}],
    comments: 5,
    description: "Implement dark mode with system preference detection",
    id: "4",
    progress: 20,
    status: "Open",
    tags: [{color: "accent", label: "Feature"}],
    title: "Feature: Dark Mode",
  },
  {
    assignees: [
      {avatar: defaultAvatars.mike, name: "Mike"},
      {avatar: defaultAvatars.anna, name: "Anna"},
      {avatar: defaultAvatars.lena, name: "Lena"},
    ],
    attachments: 4,
    comments: 15,
    description: "Fix intermittent connection errors on the staging database",
    id: "5",
    progress: 70,
    status: "In Progress",
    tags: [
      {color: "danger", label: "Bug"},
      {color: "danger", label: "High Priority"},
    ],
    title: "Database Connection Error",
  },
  {
    assignees: [{avatar: defaultAvatars.nina, name: "Nina"}],
    comments: 2,
    description: "Optimize lazy loading and reduce initial bundle size",
    id: "6",
    image: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/robot1.jpeg",
    progress: 100,
    status: "Closed",
    tags: [{color: "success", label: "Done"}],
    title: "Performance Optimization",
  },
  {
    assignees: [{avatar: defaultAvatars.dave, name: "Dave"}],
    description: "Broken homepage link returns 404 for new visitors",
    id: "7",
    status: "Open",
    tags: [{color: "danger", label: "Bug"}],
    title: "Broken Link on Homepage",
  },
  {
    assignees: [
      {avatar: defaultAvatars.omar, name: "Omar"},
      {avatar: defaultAvatars.anna, name: "Anna"},
    ],
    attachments: 1,
    comments: 7,
    description: "Allow users to export reports and data as PDF files",
    id: "8",
    progress: 100,
    status: "Closed",
    tags: [
      {color: "accent", label: "Feature"},
      {color: "success", label: "Done"},
    ],
    title: "Feature: Export to PDF",
  },
];

let nextTicketId = 100;

export const AddTaskModalContext = createContext<{open: () => void}>({open: () => {}});

export function AddTaskModalProvider({
  children,
  column,
  kanban,
}: {
  children: React.ReactNode;
  column: string;
  kanban: UseKanbanReturn<Ticket>;
}) {
  const [isOpen, setOpen] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const descRef = useRef<HTMLTextAreaElement>(null);

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = titleRef.current?.value?.trim();
    const desc = descRef.current?.value?.trim();

    if (!title) return;

    kanban.addItem({
      description: desc || "",
      id: String(++nextTicketId),
      status: column,
      title,
    });
    setOpen(false);
  };

  return (
    <AddTaskModalContext value={{open: () => setOpen(true)}}>
      {children}
      <Modal>
        <Modal.Backdrop isOpen={isOpen} onOpenChange={setOpen}>
          <Modal.Container>
            <Modal.Dialog className="sm:max-w-[380px]">
              <Modal.CloseTrigger />
              <Modal.Header>
                <Modal.Heading>Add task to {column}</Modal.Heading>
              </Modal.Header>
              <Modal.Body className="flex flex-col gap-4 overflow-visible">
                <form className="flex flex-col gap-4" id="add-task-form" onSubmit={handleAdd}>
                  <TextField autoFocus name="title" variant="secondary">
                    <Label>Title</Label>
                    <Input ref={titleRef} placeholder="Task title" />
                  </TextField>
                  <TextField name="description" variant="secondary">
                    <Label>Description</Label>
                    <TextArea ref={descRef} placeholder="Brief description" rows={3} />
                  </TextField>
                </form>
              </Modal.Body>
              <Modal.Footer className="gap-2">
                <Button slot="close" variant="ghost">
                  Cancel
                </Button>
                <Button form="add-task-form" type="submit">
                  Add task
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </AddTaskModalContext>
  );
}

export function AddTaskButton() {
  const {open} = useContext(AddTaskModalContext);

  return (
    <div className="p-2">
      <Button fullWidth variant="outline" onPress={open}>
        <Plus />
        Add a task
      </Button>
    </div>
  );
}

export const ticketColumns = ["Open", "In Progress", "Closed"];

export function ColumnOptionsDropdown({
  column,
  kanban,
}: {
  column: string;
  kanban: UseKanbanReturn<Ticket>;
}) {
  const otherColumns = ticketColumns.filter((c) => c !== column);
  const columnItems = kanban.list.items.filter((item) => item.status === column);

  return (
    <Dropdown>
      <Button isIconOnly aria-label="More options" size="sm" variant="ghost">
        <Ellipsis />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu>
          <Dropdown.Section>
            <Header>Column</Header>
            <Dropdown.Item
              textValue="Clear column"
              onAction={() => {
                for (const item of columnItems) kanban.removeItem(item.id);
              }}
            >
              <TrashBin className="text-danger" />
              <Label className="text-danger">Clear all tasks</Label>
            </Dropdown.Item>
          </Dropdown.Section>
          {otherColumns.length > 0 && (
            <>
              <Separator />
              <Dropdown.Section>
                <Header>Move all to</Header>
                {otherColumns.map((col) => (
                  <Dropdown.Item
                    key={col}
                    textValue={`Move all to ${col}`}
                    onAction={() => {
                      for (const item of columnItems) kanban.moveItem(item.id, col);
                    }}
                  >
                    <ArrowRight className="rtl:-scale-x-100" />
                    <Label>{col}</Label>
                  </Dropdown.Item>
                ))}
              </Dropdown.Section>
            </>
          )}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}

export function TicketColumn({
  color,
  column,
  icon,
  kanban,
}: {
  color?: string;
  column: string;
  icon?: React.ReactNode;
  kanban: UseKanbanReturn<Ticket>;
}) {
  const {renderDropIndicator} = useKanbanCardPlaceholder({
    renderIndicator: (target) => <Kanban.DropIndicator target={target} />,
  });
  const {dragAndDropHooks, items} = useKanbanColumn(kanban, column, {renderDropIndicator});
  const {open: openAddModal} = useContext(AddTaskModalContext);

  return (
    <Kanban.Column>
      <Kanban.ColumnHeader>
        {icon ? (
          <Kanban.ColumnIndicator className={color}>{icon}</Kanban.ColumnIndicator>
        ) : (
          !!color && <Kanban.ColumnIndicator className={color} />
        )}
        <Kanban.ColumnTitle>{column}</Kanban.ColumnTitle>
        <Kanban.ColumnCount>{items.length}</Kanban.ColumnCount>
        <Kanban.ColumnActions>
          <Button isIconOnly aria-label="Add task" size="sm" variant="ghost" onPress={openAddModal}>
            <Plus />
          </Button>
          <ColumnOptionsDropdown column={column} kanban={kanban} />
        </Kanban.ColumnActions>
      </Kanban.ColumnHeader>
      <Kanban.ColumnBody>
        <Kanban.ScrollShadow className="max-h-[600px]">
          <Kanban.CardList aria-label={column} dragAndDropHooks={dragAndDropHooks} items={items}>
            {(item) => (
              <Kanban.Card
                className="[&>[data-slot=kanban-card-content]]:gap-0 [&>[data-slot=kanban-card-content]]:p-0"
                textValue={item.title}
              >
                {!!item.image && (
                  <img
                    alt=""
                    className="h-32 w-full rounded-lg object-cover"
                    draggable={false}
                    src={item.image}
                  />
                )}
                <div className="flex flex-col gap-2">
                  <span className="text-foreground leading-snug font-semibold">{item.title}</span>
                  <Text className="text-muted line-clamp-2 text-sm" slot="description">
                    {item.description}
                  </Text>

                  {!!item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <Chip key={tag.label} color={tag.color} size="sm" variant="soft">
                          {tag.label}
                        </Chip>
                      ))}
                    </div>
                  )}

                  {item.progress != null && (
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        aria-label="Progress"
                        className="flex-1"
                        color="accent"
                        size="sm"
                        value={item.progress}
                      >
                        <ProgressBar.Track>
                          <ProgressBar.Fill />
                        </ProgressBar.Track>
                      </ProgressBar>
                      <span className="text-muted text-xs tabular-nums">{item.progress}%</span>
                    </div>
                  )}

                  {!!(item.assignees || item.comments || item.attachments) && (
                    <div className="mt-0.5 flex items-center justify-between">
                      {item.assignees && item.assignees.length > 0 ? (
                        <div className="flex -space-x-2">
                          {item.assignees.slice(0, 3).map((a) => (
                            <Avatar
                              key={a.name}
                              className="ring-background size-5 ring-2"
                              size="sm"
                            >
                              <Avatar.Image alt={a.name} src={a.avatar} />
                              <Avatar.Fallback>{a.name[0]}</Avatar.Fallback>
                            </Avatar>
                          ))}
                          {item.assignees.length > 3 && (
                            <Avatar className="ring-background size-5 ring-2" size="sm">
                              <Avatar.Fallback className="text-xs">
                                +{item.assignees.length - 3}
                              </Avatar.Fallback>
                            </Avatar>
                          )}
                        </div>
                      ) : (
                        <span />
                      )}
                      {!!(item.comments || item.attachments) && (
                        <div className="text-muted flex items-center gap-2.5 text-xs">
                          {!!item.comments && (
                            <span className="flex items-center gap-1">
                              <Comment className="size-3.5" />
                              {item.comments}
                            </span>
                          )}
                          {!!item.attachments && (
                            <span className="flex items-center gap-1">
                              <Paperclip className="size-3.5" />
                              {item.attachments}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </Kanban.Card>
            )}
          </Kanban.CardList>
        </Kanban.ScrollShadow>
        <AddTaskButton />
      </Kanban.ColumnBody>
    </Kanban.Column>
  );
}
