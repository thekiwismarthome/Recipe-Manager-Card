/**
 * Home Assistant To-do lists (todo.* entities) used as shopping destinations.
 */

/** All To-do entities Home Assistant knows about, sorted by name. */
export function allTodoListIds(hass) {
  const states = hass?.states ?? {};
  return Object.keys(states)
    .filter(id => id.startsWith('todo.'))
    .sort((a, b) => todoListName(hass, a).localeCompare(todoListName(hass, b)));
}

export function todoListName(hass, entityId) {
  return hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
}

/**
 * Entity IDs of the To-do lists to offer as shopping destinations.
 * A list chosen in Settings (settings.todoLists) wins; until the user chooses,
 * default to the lists of Home Assistant's built-in Shopping List integration.
 */
export function resolveTodoListIds(hass, settings) {
  const all = allTodoListIds(hass);
  if (Array.isArray(settings?.todoLists)) return all.filter(id => settings.todoLists.includes(id));
  return all.filter(id => hass?.entities?.[id]?.platform === 'shopping_list');
}
