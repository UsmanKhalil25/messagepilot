import { CircleAlertIcon, InfoIcon, PlusIcon, SendIcon, Trash2Icon } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const channels = [
  { label: "Email", value: "email" },
  { label: "SMS", value: "sms" },
  { label: "Push", value: "push" },
];

const contacts = [
  { initials: "AL", name: "Ada Lovelace", email: "ada@example.com", status: "Active" },
  { initials: "GH", name: "Grace Hopper", email: "grace@example.com", status: "Active" },
  { initials: "AT", name: "Alan Turing", email: "alan@example.com", status: "Invited" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">messagepilot</h1>
          <p className="text-muted-foreground">shadcn/ui components in your preset theme.</p>
        </div>
        <ThemeToggle />
      </header>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>New message</CardTitle>
              <CardDescription>Input, Select, Textarea and Checkbox</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="recipient">To</FieldLabel>
                  <Input id="recipient" type="email" placeholder="name@example.com" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="channel">Channel</FieldLabel>
                  <Select items={channels} defaultValue="email">
                    <SelectTrigger id="channel" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {channels.map((channel) => (
                          <SelectItem key={channel.value} value={channel.value}>
                            {channel.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">Message</FieldLabel>
                  <Textarea id="message" placeholder="Write your message" className="min-h-24" />
                </Field>
                <Field orientation="horizontal">
                  <Checkbox id="copy" defaultChecked />
                  <FieldLabel htmlFor="copy">Send me a copy</FieldLabel>
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="ghost">Cancel</Button>
              <Button>
                <SendIcon data-icon="inline-start" />
                Send
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alerts</CardTitle>
              <CardDescription>Default and destructive</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Alert>
                <InfoIcon />
                <AlertTitle>Message scheduled</AlertTitle>
                <AlertDescription>It will be sent tomorrow at 9:00.</AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <CircleAlertIcon />
                <AlertTitle>Message not sent</AlertTitle>
                <AlertDescription>Check the recipient and try again.</AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Buttons and badges</CardTitle>
              <CardDescription>Every variant, plus sizes</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="destructive">
                  <Trash2Icon data-icon="inline-start" />
                  Delete
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="xs">Extra small</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button size="icon" variant="outline" aria-label="Add">
                  <PlusIcon />
                </Button>
                <Button disabled>Disabled</Button>
              </div>
              <Separator />
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workspace</CardTitle>
              <CardDescription>Tabs, Avatar and Switch, with sample data</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="contacts" className="gap-4">
                <TabsList>
                  <TabsTrigger value="contacts">Contacts</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="contacts">
                  <ul className="flex flex-col gap-4">
                    {contacts.map((contact) => (
                      <li key={contact.email} className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{contact.initials}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium">{contact.name}</p>
                          <p className="truncate text-muted-foreground">{contact.email}</p>
                        </div>
                        <Badge variant={contact.status === "Active" ? "secondary" : "outline"}>
                          {contact.status}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                <TabsContent value="notifications">
                  <FieldGroup>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor="replies">Replies</FieldLabel>
                        <FieldDescription>When someone answers a message.</FieldDescription>
                      </FieldContent>
                      <Switch id="replies" defaultChecked />
                    </Field>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor="failures">Failed messages</FieldLabel>
                        <FieldDescription>When a message can&apos;t be delivered.</FieldDescription>
                      </FieldContent>
                      <Switch id="failures" />
                    </Field>
                  </FieldGroup>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
