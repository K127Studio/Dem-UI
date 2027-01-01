import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { ArrowDownToLine, CalendarDays, Disc3, GitBranch, Plus, RotateCcw, Search, Server, Settings, Waves } from "lucide-react";
import { UIProvider, type ThemeMode } from "@dem-ui/foundation";
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, Heading, Input, Paragraph, Progress, Select, Switch } from "@dem-ui/base";
import { AccordionGroup, ConfirmModal, DataTable, Modal, Tabs, TabsContent, TabsList, TabsTrigger, type ColumnDef } from "@dem-ui/functional";
import { Quote, SimpleHero } from "@dem-ui/content";
import { AdminShell, FormCard, FormNote, FormSectionHeading, TabHeading, ToggleRow } from "@dem-ui/ui";
import { SeventiesToggle } from "@dem-ui/toggles";
import { themes } from "@dem-ui/themes";

const SHOWN = ["seventies", "console", "soft"] as const;
type Shown = (typeof SHOWN)[number];

function Wrap({ children }: { children: ReactNode }) {
  return <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-16 md:px-8">{children}</div>;
}

const RECORDS = [
  { title: "Sunday Driver", artist: "The Marigold Band", year: 1974, note: "Warm organ, lazy drums and the best B-side in the shop." },
  { title: "Velvet Weather", artist: "Ines Caldera", year: 1977, note: "Recorded in one night, with the windows open." },
  { title: "Long Way Round", artist: "Kilo & Sons", year: 1972, note: "Road songs for people who never learned to drive." },
];

interface SceneProps { isDark: boolean; setIsDark: (isDark: boolean) => void }

function RecordShop({ isDark, setIsDark }: SceneProps) {
  return (
    <>
      <SimpleHero align="left" overlayOpacity={0} title="Records with a past" subtitle="Second-hand vinyl from 1968 to 1979, cleaned, played through and graded by hand.">
        <Button size="lg" variant="accent">Browse the crates</Button>
        <Button size="lg" variant="primary">Sell us your collection</Button>
      </SimpleHero>
      <Wrap>
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Heading level={2}>New in the crates</Heading>
            <div className="w-fit"><SeventiesToggle isDark={isDark} onChange={setIsDark} /></div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {RECORDS.map((record, i) => (
              <Card key={record.title} variant={i === 1 ? "elevated" : "default"}>
                <CardHeader title={record.title} subtitle={`${record.artist}, ${record.year}`} actions={<Disc3 className="h-9 w-9 text-accent" />} />
                <CardContent><Paragraph>{record.note}</Paragraph></CardContent>
                <CardFooter><Button variant={i === 1 ? "accent" : "primary"}>Add to bag</Button><Badge variant={i === 2 ? "warning" : "success"}>{i === 2 ? "Last copy" : "Mint"}</Badge></CardFooter>
              </Card>
            ))}
          </div>
        </section>
        <Quote author="Rosa" authorInfo="Behind the counter since 1981">A scratch is just the record telling you someone loved it.</Quote>
        <section className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Heading level={2}>Before you ask</Heading>
            <AccordionGroup
              defaultOpenIds={["grade"]}
              items={[
                { id: "grade", title: "How do you grade a record?", content: "We play both sides in full. If it skips, it goes in the one-euro box." },
                { id: "ship", title: "Do you ship abroad?", content: "Yes, in a stiff mailer, within two working days." },
                { id: "return", title: "Can I return one?", content: "Within 30 days, as long as you did not add any scratches." },
              ]}
            />
          </div>
          <FormCard>
            <FormSectionHeading title="Put one aside" subtitle="We keep it for a week." icon={Disc3} />
            <div className="flex flex-col gap-4">
              <Input label="Your name" placeholder="Name and surname" />
              <Input label="Record" placeholder="Title or artist" />
              <Button fullWidth>Reserve it</Button>
            </div>
          </FormCard>
        </section>
      </Wrap>
    </>
  );
}

interface Deploy { id: string; service: string; branch: string; state: "Live" | "Building" | "Failed" | "Queued"; p95: number; errors: string; age: string }
const DEPLOYS: Deploy[] = [
  { id: "d-8f21", service: "checkout", branch: "main", state: "Live", p95: 142, errors: "0.02%", age: "4 min" },
  { id: "d-8f20", service: "search-index", branch: "feat/synonyms", state: "Building", p95: 88, errors: "0.00%", age: "6 min" },
  { id: "d-8f1e", service: "billing", branch: "main", state: "Failed", p95: 910, errors: "4.71%", age: "19 min" },
  { id: "d-8f1b", service: "gateway", branch: "main", state: "Live", p95: 31, errors: "0.01%", age: "1 h" },
  { id: "d-8f17", service: "notifications", branch: "fix/retry", state: "Queued", p95: 204, errors: "0.11%", age: "1 h" },
  { id: "d-8f12", service: "media", branch: "main", state: "Live", p95: 367, errors: "0.08%", age: "3 h" },
  { id: "d-8f0c", service: "accounts", branch: "main", state: "Live", p95: 76, errors: "0.00%", age: "5 h" },
  { id: "d-8f09", service: "reports", branch: "chore/deps", state: "Live", p95: 530, errors: "0.19%", age: "8 h" },
];
const TONE = { Live: "success", Building: "primary", Failed: "danger", Queued: "neutral" } as const;
const COLUMNS: ColumnDef<Deploy>[] = [
  { key: "id", header: "Deploy", render: (d) => <span className="font-mono text-xs">{d.id}</span> },
  { key: "service", header: "Service", sortable: true },
  { key: "branch", header: "Branch", render: (d) => <span className="font-mono text-xs text-foreground-muted">{d.branch}</span> },
  { key: "state", header: "State", render: (d) => <Badge size="sm" variant={TONE[d.state]}>{d.state}</Badge> },
  { key: "p95", header: "p95 ms", align: "right", sortable: true },
  { key: "errors", header: "Errors", align: "right" },
  { key: "age", header: "Age", align: "right" },
];

function DeployDashboard() {
  const [search, setSearch] = useState("");
  const [env, setEnv] = useState("prod");
  const [selected, setSelected] = useState<string[]>(["d-8f1e"]);
  const [auto, setAuto] = useState(true);
  const rows = DEPLOYS.filter((d) => d.service.includes(search.trim().toLowerCase()));
  return (
    <AdminShell
      className="h-[calc(100dvh-4.5rem)] min-h-[40rem]"
      sidebar={{
        pathname: "/deploys",
        logo: "Harbour",
        items: [
          { name: "Deploys", href: "/deploys", icon: GitBranch },
          { name: "Services", href: "/services", icon: Server },
          { name: "Settings", href: "/settings", icon: Settings },
        ],
      }}
      header={{ title: "Production", children: <Button size="sm" variant="outline" icon={<ArrowDownToLine className="h-3.5 w-3.5" />}>Export</Button> }}
    >
      <div className="flex flex-col gap-3">
        <TabHeading title="Deploys" subtitle="8 in the last 8 hours, 1 needs attention" />
        <div className="flex flex-wrap items-center gap-2">
          <Input aria-label="Filter services" placeholder="Filter services" value={search} onChange={setSearch} leftIcon={<Search className="h-3.5 w-3.5" />} className="max-w-56" />
          <Select fullWidth={false} value={env} onChange={setEnv} options={[{ value: "prod", label: "Production" }, { value: "stage", label: "Staging" }]} />
          <Button variant="secondary" icon={<RotateCcw className="h-3.5 w-3.5" />}>Roll back</Button>
          <Button icon={<Plus className="h-3.5 w-3.5" />}>New deploy</Button>
        </div>
        <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_18rem]">
          <DataTable data={rows} columns={COLUMNS} keyExtractor={(d) => d.id} selectedIds={selected} onSelectionChange={setSelected} emptyState="No service matches this filter." />
          <div className="flex flex-col gap-3">
            <Card>
              <CardHeader title="billing" subtitle="Failed 19 min ago" actions={<Badge size="sm" variant="danger">Failed</Badge>} />
              <CardContent>
                <pre className="overflow-x-auto font-mono text-xs leading-5 text-foreground-muted">{"migrate  ok      2.1s\nhealth   timeout 30.0s\nrollback ok      4.4s"}</pre>
              </CardContent>
              <CardFooter><Button size="sm">Retry</Button><Button size="sm" variant="danger">Cancel</Button></CardFooter>
            </Card>
            <Card>
              <CardHeader title="Capacity" />
              <CardContent className="flex flex-col gap-3">
                <Progress label="CPU" value={62} max={100} />
                <Progress label="Memory" value={81} max={100} />
                <Switch label="Scale automatically" checked={auto} onChange={setAuto} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

const CLASSES = [
  { title: "Splash", age: "1 to 3 years", text: "Songs, toys and a parent in the water. No goggles needed." },
  { title: "Float", age: "4 to 6 years", text: "First strokes on the back, and how to rest when tired." },
  { title: "Glide", age: "7 to 9 years", text: "Breathing, diving for rings and the first full length." },
];

function SwimSchool() {
  const [day, setDay] = useState("sat");
  const [reminder, setReminder] = useState(true);
  return (
    <Wrap>
      <section className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <Heading level={1} className="text-5xl leading-[1.05] md:text-7xl">Small swimmers, calm water</Heading>
          <Paragraph size="lg" className="max-w-lg text-foreground-muted">Lessons for children from one to nine, four at a time, in a pool kept at 32 degrees.</Paragraph>
          <div className="flex flex-wrap gap-3"><Button size="lg">Book a trial lesson</Button><Button size="lg" variant="secondary">See the timetable</Button></div>
        </div>
        <FormCard>
          <FormSectionHeading title="Trial lesson" subtitle="Free, 30 minutes" icon={CalendarDays} />
          <div className="flex flex-col gap-5">
            <Input label="Child's name" placeholder="First name" />
            <Select label="Day" value={day} onChange={setDay} options={[{ value: "wed", label: "Wednesday, 16:30" }, { value: "sat", label: "Saturday, 10:00" }, { value: "sun", label: "Sunday, 9:30" }]} />
            <ToggleRow title="Remind me the day before" description="By text message" checked={reminder} onChange={setReminder} />
            <Button fullWidth>Book the lesson</Button>
          </div>
        </FormCard>
      </section>
      <section className="flex flex-col gap-6">
        <Heading level={2}>Pick a group</Heading>
        <div className="grid gap-6 md:grid-cols-3">
          {CLASSES.map((c, i) => (
            <Card key={c.title} variant={i === 1 ? "elevated" : "default"}>
              <CardHeader title={c.title} subtitle={c.age} actions={<Waves className="h-7 w-7" />} />
              <CardContent><Paragraph>{c.text}</Paragraph></CardContent>
              <CardFooter><Badge variant={i === 2 ? "neutral" : "success"}>{i === 2 ? "2 places left" : "Places free"}</Badge></CardFooter>
            </Card>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <Heading level={2}>What parents ask</Heading>
        <AccordionGroup
          defaultOpenIds={["bring"]}
          items={[
            { id: "bring", title: "What should we bring?", content: "A swimsuit, a towel and a snack for afterwards. We have the rest." },
            { id: "cry", title: "What if my child does not want to go in?", content: "Then we sit on the edge together. Nobody is ever pushed." },
          ]}
        />
      </section>
    </Wrap>
  );
}

/** The same components for every theme, to compare them. */
function ComponentSheet() {
  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [on, setOn] = useState(true);
  const [choice, setChoice] = useState("a");
  return (
    <Wrap>
      <section className="flex flex-col gap-8">
        <TabHeading title="Components" subtitle="The same set in each theme" />
        <div className="flex flex-wrap items-center gap-3">
          {(["primary", "secondary", "accent", "danger", "success", "outline", "ghost", "link"] as const).map((v) => <Button key={v} variant={v} className="capitalize">{v}</Button>)}
          <Button isLoading>Saving</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["neutral", "primary", "success", "warning", "danger", "outline"] as const).map((v) => <Badge key={v} variant={v} className="capitalize">{v}</Badge>)}
          <Badge variant="success" ping>Online</Badge>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <Input label="Title" placeholder="Write a title" description="Shown in the list" />
          <Input label="Email" value="name@" onChange={() => {}} error="Add the part after the @" />
          <Select label="Category" value={choice} onChange={setChoice} options={[{ value: "a", label: "News" }, { value: "b", label: "Guides" }, { value: "c", label: "Events" }]} />
        </div>
        <Switch label="Publish now" description="Visible to everyone" checked={on} onChange={setOn} />
        <div className="grid gap-8 md:grid-cols-3">
          {(["underline", "pills", "enclosed"] as const).map((variant) => (
            <Tabs key={variant} defaultValue="one" variant={variant}>
              <TabsList><TabsTrigger value="one">Write</TabsTrigger><TabsTrigger value="two">Preview</TabsTrigger><TabsTrigger value="three">History</TabsTrigger></TabsList>
              <TabsContent value="one">The draft.</TabsContent>
              <TabsContent value="two">How it will look.</TabsContent>
              <TabsContent value="three">Past versions.</TabsContent>
            </Tabs>
          ))}
        </div>
        <DataTable data={DEPLOYS.slice(0, 3)} columns={COLUMNS} keyExtractor={(d) => d.id} selectedIds={["d-8f20"]} />
        <div className="grid gap-3 md:grid-cols-3">
          <FormNote>Saved two minutes ago.</FormNote>
          <FormNote tone="warning">This page has no image.</FormNote>
          <FormNote tone="danger">The address is already in use.</FormNote>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setModal(true)}>Open a dialog</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>Delete the post</Button>
        </div>
      </section>
      <Modal isOpen={modal} onClose={() => setModal(false)}>
        <Modal.Header>Rename the post</Modal.Header>
        <Modal.Body><Input label="New title" placeholder="Write a title" /></Modal.Body>
        <Modal.Footer><Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => setModal(false)}>Rename</Button></Modal.Footer>
      </Modal>
      <ConfirmModal isOpen={confirm} tone="danger" title="Delete the post" question="Delete this post for good?" onClose={() => setConfirm(false)} onConfirm={() => setConfirm(false)} />
    </Wrap>
  );
}

const SCENES: Record<Shown, (props: SceneProps) => ReactNode> = { seventies: RecordShop, console: DeployDashboard, soft: SwimSchool };

function Showcase({ theme: initialTheme, mode: initialMode }: { theme: Shown; mode: ThemeMode }) {
  const [theme, setTheme] = useState<Shown>(initialTheme);
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const Scene = SCENES[theme];
  return (
    <UIProvider theme={themes[theme]} mode={mode} isPage>
      <header className="sticky top-0 z-[60] flex min-h-[4.5rem] flex-wrap items-center justify-between gap-3 border-b-(length:--ui-border-width) border-border bg-background px-4 py-2 md:px-8">
        <Tabs value={theme} onValueChange={(value) => setTheme(value as Shown)} variant="enclosed">
          <TabsList>{SHOWN.map((name) => <TabsTrigger key={name} value={name}>{themes[name].meta?.label ?? name}</TabsTrigger>)}</TabsList>
        </Tabs>
        <Switch label="Dark" checked={mode === "dark"} onChange={(isDark) => setMode(isDark ? "dark" : "light")} />
      </header>
      <Scene key={theme} isDark={mode === "dark"} setIsDark={(isDark) => setMode(isDark ? "dark" : "light")} />
      <ComponentSheet key={`${theme}-sheet`} />
    </UIProvider>
  );
}

const meta = {
  title: "Showcase",
  component: Showcase,
  parameters: { layout: "fullscreen" },
  argTypes: { theme: { control: "select", options: SHOWN }, mode: { control: "inline-radio", options: ["light", "dark"] } },
  args: { theme: "seventies", mode: "light" },
  // Remounts on a control change, which is when the state has to start over.
  render: (args) => <Showcase key={`${args.theme}-${args.mode}`} {...args} />,
} satisfies Meta<typeof Showcase>;

export default meta;

/** Seventies, Console and Soft, each on a page of the kind it was made for. */
export const SeventiesConsoleSoft: StoryObj<typeof meta> = {};
