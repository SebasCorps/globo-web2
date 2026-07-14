/**
 * @name Globomantics SQL string concatenation
 * @description Detects SQL queries built via string concatenation with user input.
 * @kind path-problem
 * @problem.severity error
 * @security-severity 9.0
 * @id globomantics/js/sql-injection
 * @tags security
 *       external/cwe/cwe-089
 */

import javascript
import DataFlow::PathGraph
import semmle.javascript.security.dataflow.SqlInjectionQuery

from SqlInjection::Configuration cfg, DataFlow::PathNode source, DataFlow::PathNode sink
where cfg.hasFlowPath(source, sink)
select sink.getNode(), source, sink, "This SQL query depends on $@.", source.getNode(), "user-provided value"
