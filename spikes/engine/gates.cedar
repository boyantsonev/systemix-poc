// Who may rule on a studio gate, and what an agent may call. Default is deny.

// A person rules on a gate only if they hold the role the gate waits on.
permit (principal is Person, action == Action::"rule", resource is Gate)
when { principal.roles.contains(resource.waitsOn) };

// The gate's deputy may rule in the holder's place.
permit (principal is Person, action == Action::"rule", resource is Gate)
when { resource has deputy && resource.deputy == principal };

// No agent ever rules, whatever else would allow it.
forbid (principal is Agent, action == Action::"rule", resource);

// Agents call read tools (checks, scores, status) freely.
permit (principal is Agent, action == Action::"callTool", resource is Tool)
when { resource.risk == "read" };

// A write tool (a fix, a post) needs a person holding the tool's approver role to approve this call.
permit (principal is Agent, action == Action::"callTool", resource is Tool)
when {
  resource.risk == "write" &&
  context has approvedBy &&
  context.approvedBy is Person &&
  context.approvedBy.roles.contains(resource.approver)
};
