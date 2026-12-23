import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Component, OverflowMenu, StringSelect } from "./types";
import { formatDiscordMarkdown } from "./markdown";
import styles from "./styles.module.css";

function ChevronDown() {
  return (
    <svg
      className={styles.selectChevron}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className={styles.buttonLinkIcon}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M10 5V3H5.375C4.06519 3 3 4.06519 3 5.375V18.625C3 19.9348 4.06519 21 5.375 21H18.625C19.9348 21 21 19.9348 21 18.625V14H19V19H5V5H10Z" />
      <path d="M21 2.99902H14V4.99902H17.586L9.29297 13.292L10.707 14.706L19 6.41302V9.99902H21V2.99902Z" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className={styles.fileIcon} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM6 20V4H13V9H18V20H6Z" />
    </svg>
  );
}

function renderEmoji(emoji: { name: string; id?: string; animated?: boolean }) {
  if (emoji.name.startsWith("/")) {
    return (
      <img
        className={styles.buttonEmoji}
        src={emoji.name}
        alt=""
        aria-hidden
        loading="lazy"
      />
    );
  }
  if (emoji.id) {
    const ext = emoji.animated ? "gif" : "png";
    return (
      <img
        className={styles.buttonEmoji}
        src={`https://cdn.discordapp.com/emojis/${emoji.id}.${ext}`}
        alt={emoji.name}
        loading="lazy"
      />
    );
  }
  return <span className={styles.buttonEmojiUnicode}>{emoji.name}</span>;
}

function SelectMenu({
  placeholder,
  disabled,
  values,
}: {
  placeholder: string;
  disabled?: boolean;
  values?: string[];
}) {
  return (
    <div className={styles.select} data-disabled={disabled || undefined}>
      {values && values.length > 0 ? (
        <span className={styles.selectValues}>
          {values.map((v) => (
            <span key={v} className={styles.selectChip}>{v.replace(/^@\[(.*)\]$/, "@$1")}</span>
          ))}
        </span>
      ) : (
        <span className={styles.selectPlaceholder}>{placeholder}</span>
      )}
      <ChevronDown />
    </div>
  );
}

/* Liste ouverte sous (ou au-dessus de) son déclencheur, fermée au clic extérieur.
 * Rendue dans <body> en position fixe : elle passe au-dessus des modales et des conteneurs qui défilent. */
function useDropdown(minWidth?: number) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<CSSProperties>({});

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || dropdownRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      const below = window.innerHeight - rect.bottom - 8;
      const above = rect.top - 8;
      const up = below < 240 && above > below;
      setPosition({
        ...(minWidth ? { right: document.documentElement.clientWidth - rect.right, minWidth } : { left: rect.left, width: rect.width }),
        maxHeight: Math.min(320, up ? above : below),
        ...(up ? { bottom: window.innerHeight - rect.top + 4 } : { top: rect.bottom + 4 }),
      });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, minWidth]);

  return { open, setOpen, wrapRef, dropdownRef, position };
}

function OverflowMenuButton({ component, onNavigate }: { component: OverflowMenu; onNavigate?: (customId: string) => void }) {
  const { open, setOpen, wrapRef, dropdownRef, position } = useDropdown(180);
  return (
    <div ref={wrapRef}>
      <button
        type="button"
        className={`${styles.button} ${styles.buttonSecondary} ${styles.buttonNavigable}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="…"
      >
        <svg className={styles.buttonEmoji} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="12" r="2" />
        </svg>
      </button>
      {open && createPortal(
        <div className={styles.selectDropdown} ref={dropdownRef} style={position}>
          {component.groups.map((group, g) => (
            <div key={g} className={styles.menuGroup}>
              {group.map((item) => (
                <div
                  key={item.custom_id}
                  className={`${styles.selectOption} ${item.danger ? styles.menuDanger : ""}`}
                  onClick={() => { setOpen(false); onNavigate?.(item.custom_id); }}
                >
                  {item.emoji && renderEmoji(item.emoji)}
                  {item.label}
                </div>
              ))}
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}

/* `onChange` : la valeur est tenue par le mockup, les options `default` disent ce qui est choisi. */
function StringSelectMenu({ component, onChange }: { component: StringSelect; onChange?: (values: string[]) => void }) {
  const { open, setOpen, wrapRef, dropdownRef, position } = useDropdown();
  const multi = (component.max_values ?? 1) > 1;
  const defaults = component.options.filter((o) => o.default).map((o) => o.value).slice(0, multi ? undefined : 1);
  const [local, setLocal] = useState<string[]>(defaults);
  const selected = onChange ? defaults : local;
  const setSelected = onChange ?? setLocal;
  const current = component.options.filter((o) => selected.includes(o.value));

  return (
    <div className={styles.selectWrap} ref={wrapRef}>
      <div
        className={`${styles.select} ${open ? styles.selectOpen : ""}`}
        data-disabled={component.disabled || undefined}
        onClick={() => !component.disabled && setOpen(!open)}
      >
        <span className={current.length ? styles.selectValue : styles.selectPlaceholder}>
          {current.length === 1 ? (
            <>
              {current[0].emoji && renderEmoji(current[0].emoji)}
              {current[0].label}
            </>
          ) : current.length ? (
            current.map((o) => o.label).join(", ")
          ) : (
            component.placeholder || "Faites une sélection"
          )}
        </span>
        <ChevronDown />
      </div>
      {open && createPortal(
        <div className={styles.selectDropdown} ref={dropdownRef} style={position}>
          {component.options.map((o) => (
            <div
              key={o.value}
              className={`${styles.selectOption} ${selected.includes(o.value) ? styles.selectOptionActive : ""}`}
              onClick={() => {
                if (multi) setSelected(selected.includes(o.value) ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
                else { setSelected(selected.includes(o.value) ? [] : [o.value]); setOpen(false); }
              }}
            >
              {o.emoji && renderEmoji(o.emoji)}
              <span className={styles.selectOptionBody}>
                <span className={styles.selectOptionLabel}>{o.label}</span>
                {o.description && <span className={styles.selectOptionDesc}>{o.description}</span>}
              </span>
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}

export default function ComponentRenderer({
  component,
  navigableIds,
  onNavigate,
}: {
  component: Component;
  navigableIds?: Set<string>;
  onNavigate?: (customId: string, values?: string[]) => void;
}) {
  switch (component.type) {
    // Action Row
    case 1:
      return (
        <div className={styles.actionRow}>
          {component.components.map((child, i) => (
            <ComponentRenderer key={i} component={child} navigableIds={navigableIds} onNavigate={onNavigate} />
          ))}
        </div>
      );

    // Button
    case 2: {
      const styleMap: Record<number, string> = {
        1: styles.buttonPrimary,
        2: styles.buttonSecondary,
        3: styles.buttonSuccess,
        4: styles.buttonDanger,
        5: styles.buttonLink,
      };

      const isLink = component.style === 5 && component.url;
      const isNavigable = !isLink && component.custom_id && navigableIds?.has(component.custom_id);
      const Tag = isLink ? "a" : "button";
      const extraProps =
        Tag === "a"
          ? {
              href: component.url,
              target: "_blank",
              rel: "noopener noreferrer",
            }
          : {};

      return (
        <Tag
          className={`${styles.button} ${styleMap[component.style] || styles.buttonSecondary} ${isNavigable ? styles.buttonNavigable : ""}`}
          disabled={component.disabled || undefined}
          onClick={isNavigable ? () => onNavigate?.(component.custom_id!) : undefined}
          {...extraProps}
        >
          {component.emoji && renderEmoji(component.emoji)}
          {component.label}
          {component.style === 5 && <ExternalLinkIcon />}
        </Tag>
      );
    }

    // String Select
    case 3:
      return (
        <StringSelectMenu
          component={component}
          onChange={navigableIds?.has(component.custom_id) ? (values) => onNavigate?.(component.custom_id, values) : undefined}
        />
      );

    // Menu « … »
    case 19:
      return <OverflowMenuButton component={component} onNavigate={onNavigate} />;

    // User Select
    case 5:
      return (
        <SelectMenu
          placeholder={
            component.placeholder || "Sélectionner un utilisateur"
          }
          disabled={component.disabled}
          values={component.values}
        />
      );

    // Role Select
    case 6:
      return (
        <SelectMenu
          placeholder={component.placeholder || "Sélectionner un rôle"}
          disabled={component.disabled}
          values={component.values}
        />
      );

    // Mentionable Select
    case 7:
      return (
        <SelectMenu
          placeholder={
            component.placeholder || "Faites une sélection"
          }
          disabled={component.disabled}
          values={component.values}
        />
      );

    // Channel Select
    case 8:
      return (
        <SelectMenu
          placeholder={component.placeholder || "Sélectionner un salon"}
          disabled={component.disabled}
          values={component.values}
        />
      );

    // Section
    case 9:
      return (
        <div className={styles.section}>
          <div className={styles.sectionContent}>
            {component.components.map((child, i) => (
              <ComponentRenderer key={i} component={child} navigableIds={navigableIds} onNavigate={onNavigate} />
            ))}
          </div>
          {component.accessory && (
            <div className={styles.sectionAccessory}>
              <ComponentRenderer component={component.accessory} navigableIds={navigableIds} onNavigate={onNavigate} />
            </div>
          )}
        </div>
      );

    // Text Display
    case 10:
      return <div className={styles.textDisplay}>{formatDiscordMarkdown(component.content)}</div>;

    // Thumbnail
    case 11:
      return (
        <img
          className={styles.thumbnail}
          src={component.media.url}
          alt={component.description || ""}
          loading="lazy"
        />
      );

    // Media Gallery
    case 12: {
      const count = component.items.length;
      const gridClass =
        count === 1
          ? styles.mediaGallery1
          : count === 2
            ? styles.mediaGallery2
            : styles.mediaGallery3plus;

      return (
        <div className={`${styles.mediaGallery} ${gridClass}`}>
          {component.items.map((item, i) => (
            <div key={i} className={styles.mediaGalleryItem}>
              <img
                className={`${styles.mediaGalleryImage} ${item.spoiler ? styles.mediaGallerySpoiler : ""}`}
                src={item.media.url}
                alt={item.description || ""}
                loading="lazy"
              />
              {item.description && (
                <div className={styles.mediaGalleryDesc}>
                  {item.description}
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    // Separator
    case 13: {
      const spacingClass =
        component.spacing === 2 ? styles.separatorSpacingLarge : "";
      const dividerClass =
        component.divider === false ? styles.separatorNoDivider : "";
      return (
        <hr
          className={`${styles.separator} ${spacingClass} ${dividerClass}`}
        />
      );
    }

    // File
    case 14:
      return (
        <div className={styles.file}>
          <FileIcon />
          <a
            className={styles.fileName}
            href={component.file.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {component.file.filename}
          </a>
        </div>
      );

    // Container
    case 17: {
      const borderColor = component.accent_color
        ? `#${component.accent_color.toString(16).padStart(6, "0")}`
        : undefined;

      return (
        <div className={`${styles.container} ${borderColor ? styles.containerAccent : ""}`}>
          {borderColor && <span className={styles.containerAccentBar} style={{ backgroundColor: borderColor }} />}
          {component.components.map((child, i) => (
            <ComponentRenderer key={i} component={child} navigableIds={navigableIds} onNavigate={onNavigate} />
          ))}
        </div>
      );
    }

    default:
      return null;
  }
}
