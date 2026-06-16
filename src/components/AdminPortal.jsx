import { useEffect, useState } from "react";
import { accentOptions } from "../data/content";

const tabs = [
  { id: "hero", label: "Hero" },
  { id: "identity", label: "Identity" },
  { id: "match", label: "Match" },
  { id: "about", label: "About" },
  { id: "museum", label: "Museum" },
  { id: "skills", label: "Skills" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

function Field({ label, children }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function StringListEditor({ label, items, onChange, addLabel = "Add item" }) {
  const updateItem = (index, value) => {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };

  const removeItem = (index) => {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="admin-group">
      <div className="admin-group__header">
        <strong>{label}</strong>
        <button type="button" className="admin-small-button" onClick={() => onChange([...items, "New item"])}>
          {addLabel}
        </button>
      </div>
      <div className="admin-stack">
        {items.map((item, index) => (
          <div key={`${label}-${index}`} className="admin-inline">
            <input
              value={item}
              onChange={(event) => updateItem(index, event.target.value)}
              className="admin-input"
            />
            <button type="button" className="admin-remove-button" onClick={() => removeItem(index)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ObjectListEditor({
  label,
  items,
  fields,
  onChange,
  createItem,
  addLabel = "Add item",
}) {
  const updateItem = (index, field, value) => {
    onChange(
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeItem = (index) => {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="admin-group">
      <div className="admin-group__header">
        <strong>{label}</strong>
        <button type="button" className="admin-small-button" onClick={() => onChange([...items, createItem()])}>
          {addLabel}
        </button>
      </div>
      <div className="admin-card-list">
        {items.map((item, index) => (
          <div key={`${label}-${index}`} className="admin-card">
            <div className="admin-card__header">
              <strong>{item.title || item.label || `${label} ${index + 1}`}</strong>
              <button type="button" className="admin-remove-button" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
            <div className="admin-grid">
              {fields.map((field) => (
                <Field key={field.key} label={field.label}>
                  {field.type === "textarea" ? (
                    <textarea
                      value={item[field.key] ?? ""}
                      onChange={(event) => updateItem(index, field.key, event.target.value)}
                      className="admin-textarea"
                      rows={field.rows || 3}
                    />
                  ) : field.type === "number" ? (
                    <input
                      type="number"
                      value={item[field.key] ?? 0}
                      onChange={(event) => updateItem(index, field.key, Number(event.target.value))}
                      className="admin-input"
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={item[field.key] ?? field.options[0]}
                      onChange={(event) => updateItem(index, field.key, event.target.value)}
                      className="admin-input"
                    >
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      value={item[field.key] ?? ""}
                      onChange={(event) => updateItem(index, field.key, event.target.value)}
                      className="admin-input"
                    />
                  )}
                </Field>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPortal({
  content,
  open,
  onClose,
  onLogout,
  onSave,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState("hero");
  const [draft, setDraft] = useState(content);

  useEffect(() => {
    if (open) {
      setDraft(content);
    }
  }, [content, open]);

  const updateSection = (section, updates) => {
    setDraft((current) => ({
      ...current,
      [section]: {
        ...current[section],
        ...updates,
      },
    }));
  };

  if (!open) {
    return null;
  }

  return (
    <div className="admin-portal">
      <div className="admin-portal__backdrop" onClick={onClose} />
      <aside className="admin-portal__panel">
        <div className="admin-portal__topbar">
          <div>
            <p className="eyebrow">Admin Portal</p>
            <h2>Control the stadium content</h2>
          </div>
          <div className="admin-portal__actions">
            <button type="button" className="admin-close" onClick={onLogout}>
              Logout
            </button>
            <button type="button" className="admin-close" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        <div className="admin-portal__layout">
          <div className="admin-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? "admin-tab is-active" : "admin-tab"}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="admin-editor">
            {activeTab === "hero" && (
              <div className="admin-stack">
                <Field label="Eyebrow">
                  <input
                    className="admin-input"
                    value={draft.hero.eyebrow}
                    onChange={(event) => updateSection("hero", { eyebrow: event.target.value })}
                  />
                </Field>
                <StringListEditor
                  label="Marquee Items"
                  items={draft.hero.marquee}
                  onChange={(items) => updateSection("hero", { marquee: items })}
                />
                <StringListEditor
                  label="Hero Title Lines"
                  items={draft.hero.titleLines}
                  onChange={(items) => updateSection("hero", { titleLines: items })}
                />
                <Field label="Description">
                  <textarea
                    className="admin-textarea"
                    rows="4"
                    value={draft.hero.description}
                    onChange={(event) => updateSection("hero", { description: event.target.value })}
                  />
                </Field>
                <div className="admin-grid">
                  <Field label="Primary CTA">
                    <input
                      className="admin-input"
                      value={draft.hero.primaryCta}
                      onChange={(event) => updateSection("hero", { primaryCta: event.target.value })}
                    />
                  </Field>
                  <Field label="Secondary CTA">
                    <input
                      className="admin-input"
                      value={draft.hero.secondaryCta}
                      onChange={(event) => updateSection("hero", { secondaryCta: event.target.value })}
                    />
                  </Field>
                </div>
                <StringListEditor
                  label="Stadium Zones"
                  items={draft.hero.stadiumZones}
                  onChange={(items) => updateSection("hero", { stadiumZones: items })}
                />
              </div>
            )}

            {activeTab === "identity" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Tag">
                    <input
                      className="admin-input"
                      value={draft.identity.tag}
                      onChange={(event) => updateSection("identity", { tag: event.target.value })}
                    />
                  </Field>
                  <Field label="Name">
                    <input
                      className="admin-input"
                      value={draft.identity.name}
                      onChange={(event) => updateSection("identity", { name: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Role">
                  <input
                    className="admin-input"
                    value={draft.identity.role}
                    onChange={(event) => updateSection("identity", { role: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="Stats"
                  items={draft.identity.stats}
                  fields={[
                    { key: "label", label: "Label" },
                    { key: "value", label: "Value", type: "number" },
                  ]}
                  onChange={(items) => updateSection("identity", { stats: items })}
                  createItem={() => ({ label: "New Stat", value: 80 })}
                />
                <StringListEditor
                  label="Orbit Tags"
                  items={draft.identity.orbitTags}
                  onChange={(items) => updateSection("identity", { orbitTags: items })}
                />
              </div>
            )}

            {activeTab === "match" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Section Label">
                    <input
                      className="admin-input"
                      value={draft.match.label}
                      onChange={(event) => updateSection("match", { label: event.target.value })}
                    />
                  </Field>
                  <Field label="Completion CTA">
                    <input
                      className="admin-input"
                      value={draft.match.completionCta}
                      onChange={(event) => updateSection("match", { completionCta: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.match.title}
                    onChange={(event) => updateSection("match", { title: event.target.value })}
                  />
                </Field>
                <Field label="Intro Commentary">
                  <textarea
                    className="admin-textarea"
                    rows="3"
                    value={draft.match.introCommentary}
                    onChange={(event) => updateSection("match", { introCommentary: event.target.value })}
                  />
                </Field>
                <Field label="Completion Commentary">
                  <textarea
                    className="admin-textarea"
                    rows="3"
                    value={draft.match.completionCommentary}
                    onChange={(event) => updateSection("match", { completionCommentary: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="Match Plays"
                  items={draft.match.plays}
                  fields={[
                    { key: "id", label: "Action Id" },
                    { key: "actionLabel", label: "Button Label" },
                    { key: "label", label: "Play Label" },
                    { key: "factTitle", label: "Fact Title" },
                    { key: "fact", label: "Fact", type: "textarea", rows: 3 },
                  ]}
                  onChange={(items) => updateSection("match", { plays: items })}
                  createItem={() => ({
                    id: "new-play",
                    actionLabel: "Action",
                    label: "New Play",
                    factTitle: "Unlocked Insight",
                    fact: "Add your new match insight here.",
                  })}
                />
              </div>
            )}

            {activeTab === "about" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Section Label">
                    <input
                      className="admin-input"
                      value={draft.about.label}
                      onChange={(event) => updateSection("about", { label: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.about.title}
                    onChange={(event) => updateSection("about", { title: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="Tunnel Traits"
                  items={draft.about.traits}
                  fields={[
                    { key: "title", label: "Title" },
                    { key: "text", label: "Text", type: "textarea", rows: 3 },
                  ]}
                  onChange={(items) => updateSection("about", { traits: items })}
                  createItem={() => ({
                    title: "New Trait",
                    text: "Describe this part of your player tunnel story.",
                  })}
                />
              </div>
            )}

            {activeTab === "museum" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Section Label">
                    <input
                      className="admin-input"
                      value={draft.museum.label}
                      onChange={(event) => updateSection("museum", { label: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.museum.title}
                    onChange={(event) => updateSection("museum", { title: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="Project Trophies"
                  items={draft.museum.projects}
                  fields={[
                    { key: "type", label: "Type" },
                    { key: "title", label: "Title" },
                    { key: "role", label: "Role" },
                    { key: "summary", label: "Summary", type: "textarea", rows: 3 },
                    { key: "accent", label: "Accent", type: "select", options: accentOptions },
                  ]}
                  onChange={(items) => updateSection("museum", { projects: items })}
                  createItem={() => ({
                    type: "Project Trophy",
                    title: "New Project",
                    role: "Role",
                    summary: "Describe the project trophy here.",
                    accent: accentOptions[0],
                  })}
                />
                <ObjectListEditor
                  label="Achievement Shields"
                  items={draft.museum.achievements}
                  fields={[
                    { key: "type", label: "Type" },
                    { key: "title", label: "Title" },
                    { key: "summary", label: "Summary", type: "textarea", rows: 3 },
                    { key: "accent", label: "Accent", type: "select", options: accentOptions },
                  ]}
                  onChange={(items) => updateSection("museum", { achievements: items })}
                  createItem={() => ({
                    type: "Achievement Shield",
                    title: "New Achievement",
                    summary: "Describe the unlocked achievement here.",
                    accent: accentOptions[1],
                  })}
                />
              </div>
            )}

            {activeTab === "skills" && (
              <div className="admin-stack">
                <Field label="Section Label">
                  <input
                    className="admin-input"
                    value={draft.skills.label}
                    onChange={(event) => updateSection("skills", { label: event.target.value })}
                  />
                </Field>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.skills.title}
                    onChange={(event) => updateSection("skills", { title: event.target.value })}
                  />
                </Field>
                <Field label="Section Description">
                  <textarea
                    className="admin-textarea"
                    rows="3"
                    value={draft.skills.description}
                    onChange={(event) => updateSection("skills", { description: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="Skill Items"
                  items={draft.skills.items}
                  fields={[
                    { key: "name", label: "Skill Name" },
                    { key: "score", label: "Score", type: "number" },
                    { key: "tone", label: "Accent", type: "select", options: accentOptions },
                  ]}
                  onChange={(items) => updateSection("skills", { items })}
                  createItem={() => ({
                    name: "New Skill",
                    score: 80,
                    tone: accentOptions[0],
                  })}
                />
              </div>
            )}

            {activeTab === "cv" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Section Label">
                    <input
                      className="admin-input"
                      value={draft.cv.label}
                      onChange={(event) => updateSection("cv", { label: event.target.value })}
                    />
                  </Field>
                  <Field label="Download Label">
                    <input
                      className="admin-input"
                      value={draft.cv.downloadLabel}
                      onChange={(event) => updateSection("cv", { downloadLabel: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.cv.title}
                    onChange={(event) => updateSection("cv", { title: event.target.value })}
                  />
                </Field>
                <Field label="Summary Eyebrow">
                  <input
                    className="admin-input"
                    value={draft.cv.summaryEyebrow}
                    onChange={(event) => updateSection("cv", { summaryEyebrow: event.target.value })}
                  />
                </Field>
                <Field label="Summary Title">
                  <input
                    className="admin-input"
                    value={draft.cv.summaryTitle}
                    onChange={(event) => updateSection("cv", { summaryTitle: event.target.value })}
                  />
                </Field>
                <Field label="Summary Text">
                  <textarea
                    className="admin-textarea"
                    rows="3"
                    value={draft.cv.summaryText}
                    onChange={(event) => updateSection("cv", { summaryText: event.target.value })}
                  />
                </Field>
                <ObjectListEditor
                  label="CV Highlights"
                  items={draft.cv.highlights}
                  fields={[
                    { key: "title", label: "Title" },
                    { key: "value", label: "Value" },
                    { key: "detail", label: "Detail", type: "textarea", rows: 3 },
                  ]}
                  onChange={(items) => updateSection("cv", { highlights: items })}
                  createItem={() => ({
                    title: "New Highlight",
                    value: "Value",
                    detail: "Describe the new highlight.",
                  })}
                />
                <ObjectListEditor
                  label="CV Journey"
                  items={draft.cv.journey}
                  fields={[
                    { key: "period", label: "Period" },
                    { key: "title", label: "Title" },
                    { key: "meta", label: "Meta" },
                    { key: "detail", label: "Detail", type: "textarea", rows: 3 },
                  ]}
                  onChange={(items) => updateSection("cv", { journey: items })}
                  createItem={() => ({
                    period: "New Era",
                    title: "New Role",
                    meta: "Meta",
                    detail: "Describe this CV journey item.",
                  })}
                />
              </div>
            )}

            {activeTab === "contact" && (
              <div className="admin-stack">
                <div className="admin-grid">
                  <Field label="Section Label">
                    <input
                      className="admin-input"
                      value={draft.contact.label}
                      onChange={(event) => updateSection("contact", { label: event.target.value })}
                    />
                  </Field>
                  <Field label="Submit Button">
                    <input
                      className="admin-input"
                      value={draft.contact.submitLabel}
                      onChange={(event) => updateSection("contact", { submitLabel: event.target.value })}
                    />
                  </Field>
                </div>
                <Field label="Section Title">
                  <input
                    className="admin-input"
                    value={draft.contact.title}
                    onChange={(event) => updateSection("contact", { title: event.target.value })}
                  />
                </Field>
                <StringListEditor
                  label="Sound Placeholders"
                  items={draft.contact.sounds}
                  onChange={(items) => updateSection("contact", { sounds: items })}
                />
              </div>
            )}
          </div>
        </div>

        <div className="admin-portal__footer">
          <button type="button" className="secondary-button" onClick={onReset}>
            Reset Defaults
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              onSave(draft);
              onClose();
            }}
          >
            Save Changes
          </button>
        </div>
      </aside>
    </div>
  );
}
