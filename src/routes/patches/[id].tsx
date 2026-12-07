import { A, useLocation, useParams } from "@solidjs/router";
import { Component, createResource, createSignal, For, createEffect, Show, createMemo } from "solid-js";
import { setActivePage } from "../../App";
import { getItemHref } from "@components/Cards";
import { CivFlag } from "@components/CivFlag";
import { Icon } from "@components/Icon";
import { ItemIcon } from "@components/ItemIcon";
import { Tooltip } from "@components/Tooltip";
import { scrollIntoViewIfNeeded, TableOfContents, useTableOfContents } from "@components/TableOfContents";
import { CivSlug, CIVILIZATIONS, CIVILIZATION_BY_SLUG, ItemGroup, ItemSlug, localizeCiv } from "../../config";
import { capitalize, getMapsAsItems, MapItem, sortPatchDiff } from "../../query/utils";
import { mainIntroductionCSSClass, tooltipCSSClass } from "../../styles";
import { civAbbr, Item, UnifiedItem } from "../../types/data";
import { PatchLine, PatchNotes, PatchSection, PatchSet } from "../../types/patches";
import { currentLocale, getItemName, tempHideNav } from "../../global";
import patchHistoryData from "../../../data/overview/patch-history.json";
import * as icons from "@components/icons";

interface PatchHistoryEntry {
  id: string;
  name: string;
  type: string;
  civs: civAbbr[];
  action: "deleted" | "renamed" | "reworked";
  replacedBy?: string;
  replacedByName?: string;
  icon: string;
  description?: string;
}

type PatchHistoryData = Record<string, PatchHistoryEntry[]>;

function parseVersion(v?: string): number[] {
  if (!v) return [];
  const m = v.match(/\d+(\.\d+)*/);
  return m ? m[0].split(".").map(Number) : [];
}

function compareVersions(v1?: string, v2?: string): number {
  const p1 = parseVersion(v1);
  const p2 = parseVersion(v2);
  for (let i = 0; i < Math.max(p1.length, p2.length); i++) {
    const n1 = p1[i] ?? 0;
    const n2 = p2[i] ?? 0;
    if (n1 !== n2) return n1 - n2;
  }
  return 0;
}

const SDK = import("@data/sdk");

export const PatchDetailRoute = () => {
  tempHideNav();
  const params = useParams<{ civ: CivSlug; id: string }>();
  const [patch] = createResource(async () => (await import("../../data/patches/patch")).patches.find((patch) => patch.id === params.id));
  const [civ, setCiv] = createSignal<civAbbr>(CIVILIZATION_BY_SLUG[params.civ]?.abbr);
  const [items] = createResource(patch, async (patch) => {
    if (!patch) return undefined;
    const sdk = await SDK;
    const items = patch.sections.flatMap((s) => s.changes).flatMap((c) =>
      c.items.map((ci) => [ci, sdk.Get(ci as ItemSlug)] as [string, ItemGroup<Item>])
    );
    const mapItems = getMapsAsItems();
    mapItems.forEach((mapItem) => {
      items.push([`maps/${mapItem.id}`, mapItem]);
    });
    for (const [patchVersion, entries] of Object.entries(patchHistoryData as PatchHistoryData)) {
      for (const entry of entries) {
        if (!items.some(([id, val]) => id === entry.id && val)) {
          items.push([entry.id, {
            id: entry.id,
            baseId: entry.id,
            name: entry.name,
            type: entry.type as any,
            civs: entry.civs ?? [],
            classes: [],
            icon: entry.icon,
            isHistorical: true,
            patchVersion,
            action: entry.action,
            replacedBy: entry.replacedBy,
            replacedByName: entry.replacedByName,
            description: entry.description,
          } as any]);
        }
      }
    }
    return new Map(items);
  });

  const [filteredPatchNotes] = createResource(
    () => ({ patch: patch(), items: items(), civ: civ() }),
    ({ patch, items, civ }) => {
      if (!patch || !items) return [];
      if (!civ) return patch?.sections;

      let nexttitle: string | undefined;
      return patch?.sections?.reduce((sections, s) => {
        const changes = s.changes.reduce((chs, c) => {
          if (c.civs.length ? c.civs.includes(civ) : !c.items.length || c.items.some((i) => items.get(i)?.civs.includes(civ))) {
            const filterdChange: PatchSet = { ...c };
            filterdChange.items = c.items.filter((i) => !i || items.get(i)?.civs.includes(civ));
            filterdChange.diff = filterdChange.diff.filter(([_t, _d, c]) => !c?.length || c.includes(civ));
            chs.push(filterdChange);
          }
          return chs;
        }, [] as PatchSet[]);
        if ((!s.civs?.length || (s.civs && s.civs.includes(civ))) && changes.length) {
          sections.push({ ...s, title: s.title ?? nexttitle, changes });
          nexttitle = undefined;
        }
        else {
          if (s.title)
            nexttitle = s.title;
        }

        return sections;
      }, [] as PatchSection[]);
    }
  );

  const [pagination] = createResource(params.id, async (id) => {
    const { patches } = await import("../../data/patches/patch");
    const i = patches.findIndex((p) => p.id === id);
    return { previous: patches[i - 1], next: patches[i + 1] };
  });

  createEffect(
    () =>
      patch() &&
      setActivePage({
        title: `${patch()?.name} ${civ() ? `– ${localizeCiv(CIVILIZATIONS[civ()], currentLocale())?.name}` : ""}`,
        description: patch()?.introduction,
        location: useLocation(),
      })
  );

  return (
    <TableOfContents.Provider>
      <div class="max-w-screen-lg p-4 mx-auto mt-12">
        <div class="mb-6 text-gray-300 space-x-4">
          <Show when={pagination()?.previous}>
            {(prev) => (
              <A href={`/patches/${prev().id}`} class="hover:text-white">
                <Icon icon={icons.ArrowLeftLong} class="mr-1" /> {prev().name}
              </A>
            )}
          </Show>
          <A href={"/patches/"} class="hover:text-white">
            All
          </A>
          <Show when={pagination()?.next}>
            {(next) => (
              <A href={`/patches/${next().id}`} class="hover:text-white">
                {next().name} <Icon icon={icons.ArrowRightLong} class="ml-1" />
              </A>
            )}
          </Show>
        </div>
        <h1 class="text-3xl font-bold">
          {patch()?.name} {civ() && `– ${localizeCiv(CIVILIZATIONS[civ()], currentLocale())?.name}`}
        </h1>
        <div class="text-gray-300 mt-1">
          {patch()?.date.toLocaleDateString("en-US", { dateStyle: "full" })} {patch()?.buildId && <span class="ml-2">#{patch()?.buildId}</span>}
          <span class="ml-2">
            Season {patch()?.season} {patch()?.type}
          </span>
        </div>
        <Show when={patch()?.introduction} keyed>
          {(intro) => (
            <div class={mainIntroductionCSSClass}>
              <DirtSimpleMd md={intro} />
            </div>
          )}
        </Show>

        {patch()?.officialUrl && (
          <a
            href={patch()?.officialUrl}
            class="mb-8 inline-block text-gray-300 font-bold text-sm bg-gray-600 rounded px-3 py-2 hover:bg-gray-500 hover:text-gray-50 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read full release notes <Icon icon={icons.ExternalLinkAlt} class="ml-1" />
          </a>
        )}
        {patch()?.html}
      </div>
      <div class="max-w-screen-lg p-4 mx-auto mb-4 mt-0 flex">
        <div class="mx-2 sm:mx-6 flex-auto ">
          <div class="mb-8">
            <div class="text-sm font-bold">Filter updates by civilization</div>
            <div class="flex flex-wrap gap-2 my-2">
              <A
                href={`/patches/${params.id}`}
                onClick={() => setCiv(null)}
                class={`w-10 h-6 rounded grid place-content-center bg-gray-400 uppercase text-sm text-white hover:text-gray-50 ${
                  !civ() ? "outline outline-white" : ""
                }`}
              >
                All
              </A>
              <For each={Object.values(CIVILIZATIONS)}>
                {(c) => (
                  <A href={`${civ() ? `/civs/${c.slug}` : ""}/patches/${params.id}`} onClick={() => setCiv(c.abbr)}>
                    <CivFlag abbr={c.abbr} class={`w-10 h-5.5 rounded  ${civ() == c.abbr ? "outline outline-white" : ""}`} />
                  </A>
                )}
              </For>
            </div>
            <div class="text-sm text-gray-200 my-4">Click on different units or technologies to learn more about them.</div>
          </div>

          <For each={filteredPatchNotes()}>{(section) => <Section section={section} items={items()} civ={civ()} patch={patch()} />}</For>
        </div>
        <div class="hidden lg:block sticky basis-72 min-w-[12rem] -order-1 top-24 max-h-screen overflow-y-auto pb-24 self-start align-self-start bottom-48">
          {civ() && (
            <div class="my-5 rounded-lg p-4 bg-gray-500 gap-2">
              <p class="text-gray-100 text-sm">
                Showing notes for the <CivFlag abbr={civ()} class="w-7 h-4 ml-1 inline-block" /> {localizeCiv(CIVILIZATIONS[civ()], currentLocale())?.name}. Other patch notes are hidden.
              </p>
              <A
                href={`/patches/${params.id}`}
                onClick={() => setCiv(null)}
                class="rounded basis-full grid place-content-center uppercase p-1 mt-3 bg-gray-400 text-[12px] text-white hover:text-gray-50"
              >
                View the full notes
              </A>
            </div>
          )}

          <Sidebar />
        </div>
      </div>
    </TableOfContents.Provider>
  );
};

const HistoricalItem: Component<{ item: any; patch?: PatchNotes }> = (props) => {
  let el: HTMLElement | undefined; // eslint-disable-line no-unassigned-vars
  const hist = () => props.item;
  const patchVer = () => hist().patchVersion;
  const currentVer = () => props.patch?.buildId;

  const isThisPatch = createMemo(() => {
    const cmp = compareVersions(currentVer(), patchVer());
    return cmp === 0 || (
      props.patch?.id === hist().patchVersion ||
      Boolean(props.patch?.id && props.patch.id.includes(hist().patchVersion.replace(/\./g, "-")))
    );
  });

  const isPreceding = createMemo(() => {
    const cmp = compareVersions(currentVer(), patchVer());
    return cmp < 0 && !isThisPatch();
  });

  const isDeletedInThisPatch = createMemo(() => hist().action === "deleted" && isThisPatch());

  const tooltipText = createMemo(() => {
    const repName = hist().replacedByName || (hist().replacedBy ? capitalize(hist().replacedBy.split("/")[1]?.replace(/-/g, " ")) : "");
    if (isThisPatch()) {
      if (hist().action === "deleted") {
        return `Removed from the game in this patch (Patch\u00A0${patchVer()})`;
      }
      if (hist().action === "renamed" || hist().action === "reworked") {
        return repName
          ? `Reworked / renamed into ${repName} in this patch (Patch\u00A0${patchVer()})`
          : `Reworked / renamed in this patch (Patch\u00A0${patchVer()})`;
      }
    } else if (isPreceding()) {
      if (hist().action === "deleted") {
        return `This item was removed from the game in later Patch\u00A0${patchVer()}`;
      }
      if (hist().action === "renamed" || hist().action === "reworked") {
        return repName
          ? `This item was renamed / reworked into ${repName} in later Patch\u00A0${patchVer()}`
          : `This item was renamed / reworked in later Patch\u00A0${patchVer()}`;
      }
    }
    return hist().description ?? "";
  });

  return (
    <span
      ref={el}
      class="inline-flex flex-row items-center cursor-default group"
    >
      <div class="relative mr-2 flex-none">
        <ItemIcon item={props.item} size={8} />
      </div>
      <span class={`font-bold ${isDeletedInThisPatch() ? "line-through text-red-300" : ""}`}>
        {getItemName(props.item)}
      </span>
      {isDeletedInThisPatch() && (
        <span class="ml-1.5 text-red-500 font-bold">
          <Icon icon={icons.Times} class="text-xs" />
        </span>
      )}
      {isPreceding() && (
        <span class="ml-1.5 text-amber-400/80 text-xs inline-flex items-center">
          <Icon icon={icons.InfoCircle} />
        </span>
      )}
      <Tooltip attachTo={el}>
        <div class={`${tooltipCSSClass} text-xs text-gray-200 leading-relaxed shadow-xl`}>
          <div class="whitespace-nowrap mb-1">
            <ItemIcon item={props.item} size={'inline'} class="!ml-0" />
            <span class="font-bold text-white">{props.item.name}</span>
          </div>
          <div class={isDeletedInThisPatch() ? "text-red-300" : isPreceding() ? "text-amber-200" : "text-gray-300"}>
            {tooltipText()}
          </div>
        </div>
      </Tooltip>
    </span>
  );
};

const Section: Component<{ section: PatchSection; items: Map<string, UnifiedItem | MapItem>; civ: civAbbr; patch?: PatchNotes }> = (props) => {

    const subtitle = () => {
      if (props.section.subtitle)
      {
        const civ = Object.values(CIVILIZATIONS).filter((civ) => civ.name === props.section.subtitle)[0];
        if (civ) {
          return <div class="flex items-center gap-4 w-full justify-between">
            <span>{civ.name}</span>
            <CivFlag class="inline-block h-7 opacity-50" abbr={civ.abbr} />
          </div>;
        }
      } else {
         return undefined; 
      }
    };

  return (
    <div class="mb-10 scroll-mt-24">
      { props.section.title && <TableOfContents.Anchor label={props.section.title} level={1} /> }
      { props.section.subtitle && <TableOfContents.Anchor label={props.section.subtitle} level={2} /> }

      {props.section.title && <h2 class="text-4xl font-bold mb-4 mt-20  border-b pb-3 border-white/20">{props.section.title}</h2>}
      {props.section.subtitle && <h3 class="text-2xl font-bold mb-4 border-b pb-3 border-white/20">{subtitle()}</h3>}
      {props.section.description && <p class="leading-6 text-white/80 my-8 max-w-prose whitespace-pre-wrap">{props.section.description}</p>}
      {props.section.md && <DirtSimpleMd md={props.section.md} />}
      <For each={props.section.changes}>
        {(c) => (
          <div class="mb-8">
            {(c.items.length || c.title) && (
              <div class="flex flex-wrap gap-x-4 gap-y-2 my-3">
                {c.title && <h4 class="font-bold w-full flex-none">{c.title}</h4>}
                <For each={c.items}>
                  {(ci) => {
                    const item = props.items?.get(ci);
                    if (item && props.civ && !item.civs.includes(props.civ)) return null;
                    if (item) {
                      if ((item as any).isHistorical) {
                        return <HistoricalItem item={item} patch={props.patch} />;
                      }
                      return (
                        <A
                          href={item.type == "map" ? `https://aoe4world.com/stats/maps/${item.name}` : getItemHref(item)}
                          class="inline-flex flex-row items-center"
                        >
                          <ItemIcon item={item} size={8} class="mr-2" />
                          <span class="font-bold">{getItemName(item)}</span>
                        </A>
                      );
                    }
                    const unmapped = ci.split("/");
                    console.warn(`Item not found: ${unmapped[1]} in ${unmapped[0]}`);
                    return <span class="font-bold">{capitalize(unmapped[1])}</span>;
                  }}
                </For>
              </div>
            )}
            <DiffList diff={c.diff.sort(sortPatchDiff)} />
            <DevNote note={c.note} />
            <EditorNote note={c.editorNote} />
          </div>
        )}
      </For>
    </div>
  );
};

const DevNote: Component<{ note?: string }> = (props) => {
  return (
    <Show when={props.note}><div class="my-5 rounded-lg p-4 bg-gray-500">
        <h5 class="font-bold text-gray-300 uppercase text-sm mb-1">Developer note</h5>
        <p class="text-gray-100">"{props.note}"</p>
      </div></Show>
  );
};

const EditorNote: Component<{ note?: string }> = (props) => {
  return (
    <Show when={props.note}>
      <div class="my-5 rounded-lg p-4 bg-gray-600/80 border border-gray-400/30">
        <h5 class="font-bold text-amber-300 uppercase text-sm mb-1">AoE4World editorial note</h5>
        <p class="text-gray-100">{props.note}</p>
      </div>
    </Show>
  );
};
const DiffList: Component<{ diff: PatchLine[] }> = (props) => (
  <ul>
    <For each={props.diff}>
      {([type, change]) => (
        <li class="flex py-1 ml-2">
          <div class="text-xs mr-3 mt-1 ">
            {type == "buff" && <Icon icon={icons.CirclePlus} class="text-green-700" />}
            {type == "nerf" && <Icon icon={icons.CircleMinus} class="text-red-700" />}
            {type == "fix" && <Icon icon={icons.CircleCheck} class="text-gray-300" />}
            {type == "change" && <Icon icon={icons.CircleArrowRight} class="text-gray-300" />}
          </div>
          <p class="text-gray-100 text-base">{change}</p>
        </li>
      )}
    </For>
  </ul>
);

const Sidebar = () => {
  const { headings } = useTableOfContents();

  return (
    <div class="">
      <span class="font-semibold text-gray-400">Jump to</span>
      <For each={headings()}>
        {(s) => (
          <a
            href={`#${s.id}`}
            target="_self"
            onClick={(e) => scrollIntoViewIfNeeded(e, s.id)}
            class={`block my-1 text-gray-200 hover:text-gray-50 ${s.level > 1 ? "pl-4" : "font-bold mt-3"}`}
          >
            {s.label}
          </a>
        )}
      </For>
    </div>
  );
};

const DirtSimpleMd: Component<{ md: string }> = (props) => {

  const lines = () => (props.md ?? "").split("\n");

  return (
    <div class="mb-8">
      <For each={lines()}>
        {(line) => {
          const l = line.trim();
          if (l.startsWith("###")) return <h5 class="text-md font-bold mb-2 mt-4">{l.slice(3).trimStart()}</h5>;
          if (l.startsWith("##")) return <h4 class="text-lg font-bold mb-2 mt-4">{l.slice(2).trimStart()}</h4>;
          if (l.startsWith("#")) return <h3 class="text-xl text-white font-bold  mb-2 mt-4">{l.slice(1).trimStart()}</h3>;
          if (l.startsWith("> ")) return <DevNote note={l.slice(2)} />;
          if (l.startsWith("![") && l.endsWith(")")) {
            const [, alt, url] = l.match(/!\[(.*)\]\((.*)\)/);
            return <img src={url} alt={alt} class="max-w-full my-8 rounded-md" />;
          }
          if (l.startsWith("[") && l.includes("](") && l.endsWith(")")) {
            const [, label, url] = l.match(/\[(.*)\]\((.*)\)/);
            return (
              <a href={url} class="bg-white my-2 inline-block font-bold text-black rounded-full px-4 py-2 hover:bg-white/70" target="_blank">
                {label}
              </a>
            );
          }
          if (line.startsWith("    * ") || line.startsWith("    - "))
            return (
              <p class="text-gray-100 pl-12 mb-1 text-base before:content-['●'] before:text-gray-400 before:-ml-4 before:text-xs before:inline-block before:w-6 leading-normal ">
                {line.slice(6)}
              </p>
            );
          if (l.startsWith("* ") || l.startsWith("- "))
            return (
              <p class="text-gray-100 pl-8 mb-2 text-base before:content-['●'] before:text-gray-400 before:text-xs before:-ml-6 before:inline-block before:w-6 leading-normal">
                {l.slice(2)}
              </p>
            );

          return <p class="text-gray-100 text-base my-2">{l}</p>;
        }}
      </For>
    </div>
  );
};
