import { A, useParams } from "@solidjs/router";

import { Component, createEffect, createMemo, createResource, createSignal, For, Show } from "solid-js";
import { setActivePageForItem, tryRedirectToClosestMatch } from "../../App";
import { CIVILIZATION_BY_SLUG, CivSlug, getCivConfig } from "../../config";
import { currentLocale, ensureLocaleBundle, getItemDescription } from "../../global";
import { getUnitStats } from "../../query/stats";
import { getMostAppropriateVariation } from "../../query/utils";
import { mainIntroductionCSSClass } from "../../styles";
import { civConfig, ITEMS, UnifiedItem, Unit } from "../../types/data";

import { Abilities } from "@components/Abilities";
import { getItemHref } from "@components/Cards";
import { ItemIcon } from "@components/ItemIcon";
import { ItemName } from "@components/ItemName";
import { ItemPage } from "@components/ItemPage";
import { PatchHistory } from "@components/PatchHistory";
import { RelatedContent } from "@components/RelatedContent";
import { ReportButton } from "@components/ReportButton";
import { ProductionCosts, StatBar, StatDps, StatLos, StatNumber } from "@components/Stats";
import { Recruits } from "@components/Recruits";
import * as icons from "@components/icons";
import { TechnologyCard } from "@components/TechnologyCard";
import { Tooltip } from "@components/Tooltip";

const SDK = import("@data/sdk");

export function UnitDetailRoute() {
  const itemType = ITEMS.UNITS;
  const params = useParams<{ slug: CivSlug; id: string }>();
  const civ = () => (params.slug ? getCivConfig(params.slug, currentLocale()) ?? CIVILIZATION_BY_SLUG[params.slug] : undefined);
  const [unmatched, setUnmatched] = createSignal(false);
  const [age, setAge] = createSignal(4);
  const [data] = createResource(
    () => ({ id: params.id, civ: civ(), age: age(), locale: currentLocale() }),
    async ({ id, civ, age, locale }) => {
      await ensureLocaleBundle(locale);
      const sdk = await SDK;
      const rawItem = await sdk.units.get(id);
      if (!rawItem) return undefined;
      const c = civ?.abbr;
      const [abilities, research] = await Promise.all([
        sdk.abilities.where({ civilization: c, affects: rawItem }).order("age"),
        sdk.technologies.where({ producedAt: id, civilization: c }).order("age"),
      ]);

      return {
        item: rawItem,
        variation: getMostAppropriateVariation<Unit>(rawItem, civ, age),
        abilities,
        research,
      };
    }
  );
  const item = () => data()?.item;

  createEffect(() => {
    const i = item();
    if (!i) return;
    if (civ() && !i.civs.includes(civ().abbr)) {
      const c = civ();
      tryRedirectToClosestMatch(itemType, params.id, c, () => {
        if (civ()?.abbr === c.abbr) setUnmatched(true);
      });
    } else {
      setUnmatched(false);
    }
    setActivePageForItem(i, civ());
  });

  return (
    <ItemPage.Wrapper civ={civ()}>
      <Show when={!unmatched() && data()} keyed>
        {(data) => (
          <div class="flex flex-col md:flex-row gap-4">
            <div class="basis-2/3 py-4 shrink-0">
              <ItemPage.Header item={data.variation} civ={civ()} />
              <div class={mainIntroductionCSSClass}>{getItemDescription(data.variation)}</div>

              <Recruits recruits={data.variation.recruits} civ={civ()} mode="detail" />

              <ItemPage.ExpansionInfo civ={civ()} />

              <Abilities abilities={data.abilities} civ={civ()} item={data.item} />

              <ItemPage.ProducedAt item={data.item} civ={civ()} />

              <Show when={data.research?.length}>
                <h2 class="text-lg text-white font-bold mt-12 mb-3">Researches</h2>

                <div class="grid grid-cols-2 sm:grid-cols-3 gap-y-2 flex-wrap mb-8">
                  <For each={data.research}>
                    {(tech) => {
                      let el: HTMLAnchorElement | undefined; // eslint-disable-line no-unassigned-vars
                      return (
                        <A class="flex flex-row items-center mb-2 group " ref={el} href={getItemHref(tech, civ())}>
                          <ItemIcon item={tech} link={true} size={10} class="mr-2" />
                          <ItemName item={tech} class="text-xs text-ellipsis font-bold break-words w-full text-left opacity-80 group-hover:opacity-100 whitespace-pre-wrap" />
                          <Tooltip attachTo={el}>
                            <div class="max-w-md bg-gray-800 rounded-2xl border border-item-technology">
                              <TechnologyCard item={tech} civ={civ()} venue={params.id} />
                            </div>
                          </Tooltip>
                        </A>
                      );
                    }}
                  </For>
                </div>
              </Show>
              {/* {item().name && <Fandom query={item().name} />} */}
              {!civ() && <ItemPage.CivPicker item={data.item} />}

              <PatchHistory item={data.item} civ={civ()} />

              <RelatedContent item={data.item} title={`Recommended content`} />

              <div class="my-8">
                <ReportButton />
              </div>
            </div>
            <UnitSidebar item={data.item} variation={data.variation} civ={civ()} age={age} setAge={setAge} />
          </div>
        )}
      </Show>
      <Show when={!unmatched() && item()} keyed>
        {(item) => <ItemPage.AvailableUpgrades item={item} civ={civ()} />}
      </Show>
      <Show when={unmatched() && item()} keyed>
        {(item) => <ItemPage.UnavailableForCiv item={item} civ={civ()} />}
      </Show>
      {data.error && <div class="text-red-600">Error!</div>}
    </ItemPage.Wrapper>
  );
}

const UnitSidebar: Component<{ item: UnifiedItem<Unit>; variation?: Unit; civ?: civConfig; age: () => number; setAge: (age: number) => void }> = (props) => {
  const [stats] = createResource(
    () => ({ unit: props.item, civ: props.civ }),
    (x) => getUnitStats(ITEMS.UNITS, x.unit, x.civ)
  );
  const variation = createMemo(() => props.variation ?? getMostAppropriateVariation<Unit>(props.item, props.civ, props.age()));

  const hasRecruits = () => (variation()?.recruits ?? props.item.recruits)?.length;

  return (
    <div class="flex-auto flex flex-col gap-8">
      <div class=" bg-black/70 rounded-2xl p-6 ">
        <ProductionCosts item={variation()} civ={props.civ} />
      </div>
      <Show when={stats()} keyed>
        {(stats) => (
          <>
            <div class=" bg-black/70 rounded-2xl ">
              <ItemPage.AgeTabs age={props.age} setAge={props.setAge} minAge={props.item.minAge} />
              <div class="flex flex-col gap-5 p-6">
                <Show when={!hasRecruits()}>
                  <StatBar label="Hitpoints" icon={icons.Heart} stat={stats.hitpoints} max={1000} item={props.item} age={props.age} />
                  <StatBar label="Siege Attack" icon={icons.Meteor} stat={stats.siegeAttack} max={500} multiplier={stats.burst} item={props.item} age={props.age} />
                  <StatBar label="Melee Attack" icon={icons.Swords} stat={stats.meleeAttack} max={50} item={props.item} age={props.age} />
                  <StatBar label="Ranged Attack" icon={icons.BowArrow} stat={stats.rangedAttack} max={50} multiplier={stats.burst} item={props.item} age={props.age} />
                  <StatBar
                    label={props.item.classes.includes("incendiary_ship") ? "Fire Attack" : "Torch Attack"}
                    icon={icons.Fire}
                    stat={stats.fireAttack}
                    max={50}
                    item={props.item}
                    age={props.age}
                  />
                  <StatBar label="Melee Armor" icon={icons.ShieldBlank} stat={stats.meleeArmor} max={20} displayAlways={true} item={props.item} age={props.age} />
                  <StatBar label="Ranged Armor" icon={icons.BullseyeArrow} stat={stats.rangedArmor} max={20} displayAlways={true} item={props.item} age={props.age} />
                </Show>
              </div>
            </div>
            <Show when={!hasRecruits()}>
              <div class="flex gap-5 flex-wrap bg-black/70 rounded-2xl p-6 ">
                {stats.attackSpeed && (
                  <div class="w-full">
                    <StatDps
                      label="Damage"
                      speed={stats.attackSpeed}
                      attacks={[stats.rangedAttack || stats.meleeAttack || stats.siegeAttack]}
                      age={props.age}
                    />
                  </div>
                )}
                <StatNumber label="Move Speed" stat={stats.moveSpeed} unitLabel="T/S" age={props.age} />
                <StatNumber label="Attack Speed" stat={stats.attackSpeed} unitLabel="S" age={props.age} />
                <StatNumber label="Min Range" stat={stats.minRange} unitLabel="TILES" age={props.age} />
                <StatNumber label="Range" stat={stats.maxRange} unitLabel="TILES" age={props.age} />
                <StatLos
                  label="Line of Sight"
                  stat={stats.lineOfSight}
                  statMax={stats.maxLineOfSight}
                  age={props.age}
                />
              </div>
            </Show>
          </>
        )}
      </Show>
    </div>
  );
};
