use dioxus::prelude::*;

const STYLE: &str = r#"
.fg-tabs {
  display: flex;
  position: relative;
  width: max-content;
  padding: 5px;
  border-radius: 14px;
  background: #e1d9c9;
  color: #514837;
}
.fg-tabs button, .fg-tabs i {
  width: 84px;
  height: 36px;
  border-radius: 10px;
}
.fg-tabs button {
  position: relative;
  background: transparent;
  color: inherit;
  font: 500 14px Inter, system-ui, sans-serif;
  cursor: pointer;
  border: none;
}
.fg-tabs i {
  position: absolute;
  background: white;
  box-shadow: 0 2px 5px #47311722;
  transition: transform .26s;
}
@media (prefers-reduced-motion: reduce) {
  .fg-tabs i { transition: none; }
}
"#;

#[component]
pub fn SlidingTabs(on_change: EventHandler<String>) -> Element {
    let mut selected = use_signal(|| 0usize);
    let offset = selected() * 100;

    rsx! {
        style { {STYLE} }
        nav {
            class: "fg-tabs",
            aria_label: "Time range",
            i { style: "transform: translateX({offset}%)" }
            for (index, label) in ["Day", "Week", "Month"].into_iter().enumerate() {
                button {
                    key: "{label}",
                    r#type: "button",
                    aria_pressed: selected() == index,
                    onclick: move |_| {
                        selected.set(index);
                        on_change.call(label.to_owned());
                    },
                    "{label}"
                }
            }
        }
    }
}
