import { z } from "zod/v4";

import type { ScrumwiseClient } from "./client";

export interface ToolDef {
  name: string;
  description: string;
  schema: z.ZodObject<z.ZodRawShape>;
}

function t(name: string, desc: string, shape: z.ZodRawShape): ToolDef {
  return { name, description: desc, schema: z.object(shape) };
}

// ---- Read methods ----
const readTools: ToolDef[] = [
  t(
    "getData",
    "Retrieve data from your Scrumwise account. Returns projects, people, backlog items, etc.",
    {
      projectIDs: z
        .string()
        .optional()
        .describe("Comma-separated project IDs, or 'null' for all projects"),
      includeProperties: z
        .string()
        .optional()
        .describe(
          "Comma-separated property paths, e.g. 'Project.backlogItems,BacklogItem.tasks'"
        ),
    }
  ),
  t(
    "getDataVersion",
    "Get the current data version number. Use to check if data has changed.",
    {}
  ),
  t("getTimeEntries", "Retrieve time entries.", {
    projectIDs: z
      .string()
      .optional()
      .describe("Comma-separated project IDs, or 'null' for all projects"),
    fromDate: z.string().optional().describe("Start date (yyyy-MM-dd)"),
    toDate: z.string().optional().describe("End date (yyyy-MM-dd)"),
  }),
  t("getAttachmentFileContents", "Get the file contents of an attachment.", {
    attachmentID: z.string().describe("ID of the attachment"),
  }),
  t("getFileContents", "Get the contents of a file.", {
    fileID: z.string().describe("ID of the file"),
  }),
];

// ---- Add methods ----
const addTools: ToolDef[] = [
  t("addProject", "Add a new project.", {
    name: z.string().describe("Name of the project"),
    index: z
      .string()
      .optional()
      .describe("Index to insert at, or '-1' for end"),
  }),
  t("addBacklogItem", "Add a new backlog item.", {
    projectID: z.string().describe("ID of the project"),
    backlogListID: z.string().optional().describe("ID of the backlog list"),
    name: z.string().describe("Name of the backlog item"),
    typeID: z.string().optional().describe("Type ID (Story, Bug, etc.)"),
    estimate: z.string().optional().describe("Estimate (e.g. '3d')"),
    personID: z.string().optional().describe("Assigned person ID"),
    sprintID: z.string().optional().describe("Sprint ID to assign to"),
    releaseID: z.string().optional().describe("Release ID to assign to"),
    kanbanBoardID: z
      .string()
      .optional()
      .describe("Kanban board ID to assign to"),
    description: z.string().optional().describe("Description"),
    tags: z.string().optional().describe("Comma-separated tag names"),
    externalID: z.string().optional().describe("External ID for syncing"),
  }),
  t("addTask", "Add a task to a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    name: z.string().describe("Name of the task"),
    estimate: z.string().optional().describe("Estimate (e.g. '1d')"),
    personID: z.string().optional().describe("Assigned person ID"),
    description: z.string().optional().describe("Description"),
  }),
  t("addSprint", "Add a new sprint.", {
    projectID: z.string().describe("ID of the project"),
    name: z.string().describe("Name of the sprint"),
    startDate: z.string().optional().describe("Start date (yyyy-MM-dd)"),
    endDate: z.string().optional().describe("End date (yyyy-MM-dd)"),
  }),
  t("addRelease", "Add a new release.", {
    projectID: z.string().describe("ID of the project"),
    name: z.string().describe("Name of the release"),
    startDate: z.string().optional().describe("Start date (yyyy-MM-dd)"),
    endDate: z.string().optional().describe("End date (yyyy-MM-dd)"),
  }),
  t("addComment", "Add a comment to an object.", {
    objectID: z.string().describe("ID of the object to comment on"),
    objectType: z
      .string()
      .describe("Type of the object (BacklogItem, Task, Sprint, etc.)"),
    text: z.string().describe("Comment text"),
  }),
  t(
    "addAttachment",
    "Add a file attachment to an object (base64 encoded). Input is JSON.",
    {
      objectID: z.string().describe("ID of the object"),
      objectType: z
        .string()
        .describe("Type of the object (BacklogItem, Task, etc.)"),
      filename: z.string().describe("Name of the file"),
      contentType: z.string().describe("MIME type of the file"),
      data: z.string().describe("Base64-encoded file data"),
    }
  ),
  t("addChecklist", "Add a checklist to a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    name: z.string().describe("Name of the checklist"),
  }),
  t("addChecklistItem", "Add an item to a checklist.", {
    checklistID: z.string().describe("ID of the checklist"),
    text: z.string().describe("Text of the checklist item"),
  }),
  t("addMessage", "Add a message to a project.", {
    projectID: z.string().describe("ID of the project"),
    subject: z.string().describe("Subject of the message"),
    body: z.string().describe("Body of the message"),
  }),
  t("addPerson", "Add a person to your account.", {
    name: z.string().describe("Name of the person"),
    email: z.string().optional().describe("Email address"),
    initials: z.string().optional().describe("Initials"),
  }),
  t("addRelationship", "Add a relationship between two objects.", {
    type: z
      .string()
      .describe("Type of relationship (e.g. 'dependsOn', 'relatedTo')"),
    fromObjectID: z.string().describe("ID of the source object"),
    fromObjectType: z.string().describe("Type of the source object"),
    toObjectID: z.string().describe("ID of the target object"),
    toObjectType: z.string().describe("Type of the target object"),
  }),
  t("addTag", "Add a new tag.", {
    projectID: z.string().describe("ID of the project"),
    name: z.string().describe("Name of the tag"),
    color: z.string().optional().describe("Color (hex or named color)"),
  }),
  t("addTagOnObject", "Add a tag to an object.", {
    tagID: z.string().describe("ID of the tag"),
    objectID: z.string().describe("ID of the object"),
    objectType: z.string().describe("Type of the object"),
  }),
  t("addTimeEntry", "Add a time entry (log time).", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    taskID: z
      .string()
      .optional()
      .describe("ID of the task (if logging time to a task)"),
    personID: z.string().describe("ID of the person"),
    usedTime: z.string().describe("Time in minutes"),
    date: z
      .string()
      .optional()
      .describe("Date (yyyy-MM-dd), defaults to today"),
    description: z
      .string()
      .optional()
      .describe("Description of the time entry"),
  }),
];

// ---- Delete methods ----
const deleteTools: ToolDef[] = [
  t("deleteBacklogItem", "Delete a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    keepHistory: z
      .string()
      .optional()
      .describe("'true' to keep history, 'false' to remove all traces"),
  }),
  t("deleteComment", "Delete a comment.", {
    commentID: z.string().describe("ID of the comment"),
  }),
  t("deleteRelationship", "Delete a relationship.", {
    relationshipID: z.string().describe("ID of the relationship"),
  }),
  t("deleteRelease", "Delete a release.", {
    releaseID: z.string().describe("ID of the release"),
  }),
  t("deleteSprint", "Delete a sprint.", {
    sprintID: z.string().describe("ID of the sprint"),
  }),
  t("deleteTag", "Delete a tag.", {
    tagID: z.string().describe("ID of the tag"),
  }),
  t("deleteTask", "Delete a task.", {
    taskID: z.string().describe("ID of the task"),
  }),
  t("deleteTimeEntry", "Delete a time entry.", {
    timeEntryID: z.string().describe("ID of the time entry"),
  }),
];

// ---- Assign / Unassign methods ----
const assignTools: ToolDef[] = [
  t(
    "assignBacklogItemToKanbanBoard",
    "Assign a backlog item to a Kanban board.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      kanbanBoardID: z.string().describe("ID of the Kanban board"),
    }
  ),
  t("assignBacklogItemToRelease", "Assign a backlog item to a release.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    releaseID: z.string().describe("ID of the release"),
  }),
  t("assignBacklogItemToSprint", "Assign a backlog item to a sprint.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    sprintID: z.string().describe("ID of the sprint"),
  }),
  t(
    "unassignBacklogItemFromKanbanBoard",
    "Unassign a backlog item from a Kanban board.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
    }
  ),
  t(
    "unassignBacklogItemFromRelease",
    "Unassign a backlog item from a release.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
    }
  ),
  t("unassignBacklogItemFromSprint", "Unassign a backlog item from a sprint.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
  }),
];

// ---- Move methods ----
const moveTools: ToolDef[] = [
  t(
    "moveBacklogItemToBacklogList",
    "Move a backlog item to a different backlog list.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      backlogListID: z.string().describe("ID of the target backlog list"),
    }
  ),
  t("moveBacklogItemToBoardColumn", "Move a backlog item to a board column.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    boardColumnID: z.string().describe("ID of the target board column"),
  }),
  t("moveTaskToBoardColumn", "Move a task to a board column.", {
    taskID: z.string().describe("ID of the task"),
    boardColumnID: z.string().describe("ID of the target board column"),
  }),
];

// ---- Remove methods ----
const removeTools: ToolDef[] = [
  t("removeTagFromObject", "Remove a tag from an object.", {
    tagID: z.string().describe("ID of the tag"),
    objectID: z.string().describe("ID of the object"),
    objectType: z.string().describe("Type of the object"),
  }),
];

// ---- Setter methods (property-specific) ----
const setterTools: ToolDef[] = [
  t(
    "setAvailableTimeForTeamInSprint",
    "Set the available time for a team in a sprint.",
    {
      sprintID: z.string().describe("ID of the sprint"),
      teamID: z.string().describe("ID of the team"),
      availableTime: z.string().describe("Available time in minutes"),
    }
  ),

  // Backlog item setters
  t(
    "setBacklogItemAssignedPersonID",
    "Set the assigned person for a backlog item.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      personID: z
        .string()
        .optional()
        .describe("ID of the person (omit to unassign)"),
    }
  ),
  t("setBacklogItemColor", "Set the color of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    color: z.string().describe("Color value (e.g. 'red', '#ff0000')"),
  }),
  t("setBacklogItemCreatorID", "Set the creator of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    personID: z.string().describe("ID of the person"),
  }),
  t("setBacklogItemDescription", "Set the description of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    description: z.string().describe("Description text (can include HTML)"),
  }),
  t("setBacklogItemDueDate", "Set the due date of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    dueDate: z.string().describe("Due date (yyyy-MM-dd)"),
  }),
  t("setBacklogItemEstimate", "Set the estimate of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    estimate: z.string().describe("Estimate (e.g. '3d', '1w', '0.5d')"),
  }),
  t("setBacklogItemExternalID", "Set the external ID of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setBacklogItemLink", "Set the external link of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    link: z.string().describe("URL"),
    linkTitle: z.string().optional().describe("Link title"),
  }),
  t("setBacklogItemName", "Set the name of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    name: z.string().describe("New name"),
  }),
  t(
    "setBacklogItemPositionInKanbanBoard",
    "Set a backlog item's position in a Kanban board.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      position: z.string().describe("Position (0-based index)"),
    }
  ),
  t(
    "setBacklogItemPositionInSprint",
    "Set a backlog item's position in a sprint.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      position: z.string().describe("Position (0-based index)"),
    }
  ),
  t("setBacklogItemPriority", "Set the priority of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    priority: z.string().describe("Priority value"),
  }),
  t("setBacklogItemRemainingWork", "Set remaining work on a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    remainingWork: z.string().describe("Remaining work (e.g. '2d')"),
  }),
  t(
    "setBacklogItemReproducible",
    "Set whether a bug backlog item is reproducible.",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      reproducible: z.string().describe("'true' or 'false'"),
    }
  ),
  t("setBacklogItemResolution", "Set the resolution of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    resolution: z
      .string()
      .describe("Resolution (e.g. 'Fixed', 'WontFix', 'Duplicate')"),
  }),
  t(
    "setBacklogItemRoughEstimate",
    "Set the rough estimate of a backlog item (for epics).",
    {
      backlogItemID: z.string().describe("ID of the backlog item"),
      roughEstimate: z
        .string()
        .describe("Rough estimate (e.g. 'S', 'M', 'L', 'XL')"),
    }
  ),
  t("setBacklogItemType", "Set the type of a backlog item.", {
    backlogItemID: z.string().describe("ID of the backlog item"),
    typeID: z.string().describe("Type ID (Story, Bug, Epic, etc.)"),
  }),

  // Task setters
  t("setTaskAssignedPersonID", "Set the assigned person for a task.", {
    taskID: z.string().describe("ID of the task"),
    personID: z
      .string()
      .optional()
      .describe("ID of the person (omit to unassign)"),
  }),
  t("setTaskColor", "Set the color of a task.", {
    taskID: z.string().describe("ID of the task"),
    color: z.string().describe("Color value"),
  }),
  t("setTaskDescription", "Set the description of a task.", {
    taskID: z.string().describe("ID of the task"),
    description: z.string().describe("Description text"),
  }),
  t("setTaskDueDate", "Set the due date of a task.", {
    taskID: z.string().describe("ID of the task"),
    dueDate: z.string().describe("Due date (yyyy-MM-dd)"),
  }),
  t("setTaskEstimate", "Set the estimate of a task.", {
    taskID: z.string().describe("ID of the task"),
    estimate: z.string().describe("Estimate (e.g. '1d')"),
  }),
  t("setTaskExternalID", "Set the external ID of a task.", {
    taskID: z.string().describe("ID of the task"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setTaskLink", "Set the external link of a task.", {
    taskID: z.string().describe("ID of the task"),
    link: z.string().describe("URL"),
    linkTitle: z.string().optional().describe("Link title"),
  }),
  t("setTaskName", "Set the name of a task.", {
    taskID: z.string().describe("ID of the task"),
    name: z.string().describe("New name"),
  }),
  t("setTaskRemainingWork", "Set remaining work on a task.", {
    taskID: z.string().describe("ID of the task"),
    remainingWork: z.string().describe("Remaining work (e.g. '1d')"),
  }),

  // Sprint setters
  t("setSprintDates", "Set the dates of a sprint.", {
    sprintID: z.string().describe("ID of the sprint"),
    startDate: z.string().describe("Start date (yyyy-MM-dd)"),
    endDate: z.string().describe("End date (yyyy-MM-dd)"),
  }),
  t("setSprintDescription", "Set the description of a sprint.", {
    sprintID: z.string().describe("ID of the sprint"),
    description: z.string().describe("Description text"),
  }),
  t("setSprintExternalID", "Set the external ID of a sprint.", {
    sprintID: z.string().describe("ID of the sprint"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setSprintName", "Set the name of a sprint.", {
    sprintID: z.string().describe("ID of the sprint"),
    name: z.string().describe("New name"),
  }),

  // Release setters
  t("setReleaseDates", "Set the dates of a release.", {
    releaseID: z.string().describe("ID of the release"),
    startDate: z.string().describe("Start date (yyyy-MM-dd)"),
    endDate: z.string().describe("End date (yyyy-MM-dd)"),
  }),
  t("setReleaseDescription", "Set the description of a release.", {
    releaseID: z.string().describe("ID of the release"),
    description: z.string().describe("Description text"),
  }),
  t("setReleaseExternalID", "Set the external ID of a release.", {
    releaseID: z.string().describe("ID of the release"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setReleaseName", "Set the name of a release.", {
    releaseID: z.string().describe("ID of the release"),
    name: z.string().describe("New name"),
  }),

  // Comment setters
  t("setCommentExternalID", "Set the external ID of a comment.", {
    commentID: z.string().describe("ID of the comment"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setCommentText", "Set the text of a comment.", {
    commentID: z.string().describe("ID of the comment"),
    text: z.string().describe("New comment text"),
  }),

  // Checklist setters
  t("setChecklistExternalID", "Set the external ID of a checklist.", {
    checklistID: z.string().describe("ID of the checklist"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setChecklistItemExternalID", "Set the external ID of a checklist item.", {
    checklistItemID: z.string().describe("ID of the checklist item"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setChecklistItemIsChecked", "Set whether a checklist item is checked.", {
    checklistItemID: z.string().describe("ID of the checklist item"),
    isChecked: z.string().describe("'true' or 'false'"),
  }),

  // Time entry setters
  t("setTimeEntryExternalID", "Set the external ID of a time entry.", {
    timeEntryID: z.string().describe("ID of the time entry"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setTimeEntryUsedTime", "Set the used time of a time entry.", {
    timeEntryID: z.string().describe("ID of the time entry"),
    usedTime: z.string().describe("Time in minutes"),
  }),

  // External ID setters (object-level)
  t("setBacklogExternalID", "Set the external ID of a backlog list.", {
    backlogListID: z.string().describe("ID of the backlog list"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setBacklogListExternalID", "Set the external ID of a backlog list.", {
    backlogListID: z.string().describe("ID of the backlog list"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setBoardColumnExternalID", "Set the external ID of a board column.", {
    boardColumnID: z.string().describe("ID of the board column"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setBoardExternalID", "Set the external ID of a board.", {
    boardID: z.string().describe("ID of the board"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setCommitExternalID", "Set the external ID of a commit.", {
    commitID: z.string().describe("ID of the commit"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setCustomFieldValue", "Set the value of a custom field on an object.", {
    objectID: z.string().describe("ID of the object"),
    objectType: z.string().describe("Type of the object"),
    customFieldID: z.string().describe("ID of the custom field"),
    value: z.string().describe("Value to set"),
  }),
  t("setFileExternalID", "Set the external ID of a file.", {
    fileID: z.string().describe("ID of the file"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setMessageExternalID", "Set the external ID of a message.", {
    messageID: z.string().describe("ID of the message"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setPersonExternalID", "Set the external ID of a person.", {
    personID: z.string().describe("ID of the person"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setProjectExternalID", "Set the external ID of a project.", {
    projectID: z.string().describe("ID of the project"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setRelationshipExternalID", "Set the external ID of a relationship.", {
    relationshipID: z.string().describe("ID of the relationship"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t(
    "setRetrospectiveCardExternalID",
    "Set the external ID of a retrospective card.",
    {
      cardID: z.string().describe("ID of the retrospective card"),
      externalID: z.string().describe("External ID for syncing"),
    }
  ),
  t("setRetrospectiveExternalID", "Set the external ID of a retrospective.", {
    retrospectiveID: z.string().describe("ID of the retrospective"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setTagExternalID", "Set the external ID of a tag.", {
    tagID: z.string().describe("ID of the tag"),
    externalID: z.string().describe("External ID for syncing"),
  }),
  t("setTeamExternalID", "Set the external ID of a team.", {
    teamID: z.string().describe("ID of the team"),
    externalID: z.string().describe("External ID for syncing"),
  }),
];

export const ALL_TOOLS: ToolDef[] = [
  ...readTools,
  ...addTools,
  ...deleteTools,
  ...assignTools,
  ...moveTools,
  ...removeTools,
  ...setterTools,
];

export function getToolHandler(tool: ToolDef, client: ScrumwiseClient) {
  return async (args: Record<string, string>) => {
    const result = await client.callMethod(tool.name, args);
    return JSON.stringify(result, null, 2);
  };
}
