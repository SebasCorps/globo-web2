/**
 * @name Globomantics SQL string concatenation
 * @description Detects SQL queries built via template-literal string interpolation.
 * @kind problem
 * @problem.severity error
 * @security-severity 9.0
 * @id globomantics/js/sql-injection
 * @tags security
 *       external/cwe/cwe-089
 */

import javascript

from MethodCallExpr call, TemplateLiteral query
where
  call.getMethodName() in ["run", "get", "all", "exec"] and
  call.getArgument(0) = query and
  exists(query.getAnElement())
select call, "This database call builds a SQL query using string interpolation, which may allow SQL injection."
